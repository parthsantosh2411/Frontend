import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';
import Home from '../pages/Home';
import Login from '../pages/Login';
import OTPVerify from '../pages/OTPVerify';
import Dashboard from '../pages/Dashboard';
import ManageUsers from '../pages/ManageUsers';
import ReviewLink from '../pages/ReviewLink';
import ThankYou from '../pages/ThankYou';
import LoadingScreen from '../components/LoadingScreen';
import { useAuth } from '../context/AuthContext';

function LoginGuard({ children }) {
  const { isAuthenticated, otpVerified } = useAuth();
  if (isAuthenticated && otpVerified) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
}

function OTPGuard({ children }) {
  const { isAuthenticated, otpVerified } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (otpVerified) return <Navigate to="/dashboard" replace />;
  return children;
}

export default function AppRoutes() {
  const { loading } = useAuth();

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/login"
          element={
            <LoginGuard>
              <Login />
            </LoginGuard>
          }
        />
        <Route
          path="/otp-verify"
          element={
            <OTPGuard>
              <OTPVerify />
            </OTPGuard>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manage-users"
          element={
            <ProtectedRoute requiredRoles={['BRAND_ADMIN']}>
              <ManageUsers />
            </ProtectedRoute>
          }
        />
        <Route path="/review/:token" element={<ReviewLink />} />
        <Route path="/review" element={<ReviewLink />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
