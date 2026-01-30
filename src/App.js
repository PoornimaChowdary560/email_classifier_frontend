import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import PrivateRoute from "./components/PrivateRoute";
import AuthWrapper from "./components/AuthWrapper";
import UploadEmail from "./pages/UploadEmail";
import CSVUpload from "./pages/CSVUpload";
import Inbox from "./pages/Inbox";
import EmailDetail from "./pages/EmailDetail";
import ReportsPage from "./pages/ReportsPage";
import Home from "./pages/Home";



function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes, but wrapped */}
        
        <Route path="/" element={<Home />} />
        <Route
          path="/login"
          element={
            <AuthWrapper>
              <Login />
            </AuthWrapper>
          }
        />
        <Route
          path="/register"
          element={
            <AuthWrapper>
              <Register />
            </AuthWrapper>
          }
        />

        {/* Protected routes */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />

        <Route path="/upload" element={<PrivateRoute><UploadEmail/></PrivateRoute>} />
        <Route path="/upload-csv" element={<PrivateRoute><CSVUpload/></PrivateRoute>} />
        <Route path="/inbox" element={<PrivateRoute><Inbox/></PrivateRoute>} />
        <Route path="/emails/:id" element={<PrivateRoute><EmailDetail/></PrivateRoute>} />
        <Route path="/reports" element={<PrivateRoute><ReportsPage/></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
