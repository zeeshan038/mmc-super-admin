import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  // Check if user is authenticated and has admin role
  if (!token || role !== 'admin') {
    // Redirect to login page if not authenticated or not admin
    return <Navigate to="/login" replace />;
  }

  // If authenticated and admin, render the protected component
  return children;
};

export default ProtectedRoute;
