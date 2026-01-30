import React from "react";
import { Navigate } from "react-router-dom";

const AuthWrapper = ({ children }) => {
  const token = localStorage.getItem("access_token");
  if (token) {
    // already logged in → go to dashboard
    return <Navigate to="/dashboard" replace />;
  }
  return children; // not logged in → show login/register
};

export default AuthWrapper;
