// src/api.js
import axios from "axios";

const BASE_URL = process.env.REACT_APP_API_BASE_URL;
 // no trailing slash
// endpoints we must NOT attach Authorization header to
const AUTH_PATH_REGEX = /\/?accounts\/(login\/?|register\/?|token\/refresh\/?)/i;

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Load token from localStorage if exists
const accessToken = localStorage.getItem("access_token");
if (accessToken) {
  api.defaults.headers.common["Authorization"] = `Bearer ${accessToken}`;
}


// refresh control
let isRefreshing = false;
let refreshSubscribers = [];

function subscribeTokenRefresh(cb) {
  refreshSubscribers.push(cb);
}
function onRefreshed(newToken) {
  refreshSubscribers.forEach((cb) => cb(newToken));
  refreshSubscribers = [];
}

// Request interceptor: attach access token for non-auth endpoints only
api.interceptors.request.use(
  (config) => {
    try {
      // config.url can be like "accounts/login/" or "/accounts/login/" — regexp handles both
      const skipAuth = AUTH_PATH_REGEX.test(config.url || "");
      const token = localStorage.getItem("access_token");
      if (token && !skipAuth) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (err) {
      // noop
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: on 401 attempt token refresh (but not for auth endpoints)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const originalRequest = error.config;
    if (!originalRequest) return Promise.reject(error);

    // If response is 401 and request is not an auth endpoint
    const status = error.response ? error.response.status : null;
    const isAuthRequest = AUTH_PATH_REGEX.test(originalRequest.url || "");

    if (status === 401 && !isAuthRequest) {
      // Avoid retry loops
      if (originalRequest._retry) {
        return Promise.reject(error);
      }
      // If we are already refreshing, queue the request
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          subscribeTokenRefresh((token) => {
            // update header and retry
            originalRequest.headers.Authorization = `Bearer ${token}`;
            resolve(api(originalRequest));
          });
        });
      }

      // Start refresh
      originalRequest._retry = true;
      isRefreshing = true;

      const refreshToken = localStorage.getItem("refresh_token");
      if (!refreshToken) {
        // no refresh token -> force logout
        localStorage.clear();
        window.location.href = "/"; // or '/login'
        return Promise.reject(error);
      }

      // Call token refresh endpoint directly with axios (bypass interceptors by using axios)
      return new Promise((resolve, reject) => {
        axios
          .post(`${BASE_URL}/accounts/token/refresh/`, { refresh: refreshToken })
          .then((res) => {
            const newAccess = res.data.access;
            const newRefresh = res.data.refresh; // may be undefined if server doesn't return it
            // Save tokens
            if (newAccess) {
              localStorage.setItem("access_token", newAccess);
            }
            if (newRefresh) {
              localStorage.setItem("refresh_token", newRefresh);
            }
            // update Authorization header on the api instance defaults (for future requests)
            api.defaults.headers.common.Authorization = `Bearer ${newAccess}`;
            // notify queued requests
            onRefreshed(newAccess);
            // retry original request
            originalRequest.headers.Authorization = `Bearer ${newAccess}`;
            resolve(api(originalRequest));
          })
          .catch((err) => {
            // refresh failed -> logout
            localStorage.clear();
            window.location.href = "/"; // or '/login'
            reject(err);
          })
          .finally(() => {
            isRefreshing = false;
          });
      });
    }
    return Promise.reject(error);
  }
);

export default api;
