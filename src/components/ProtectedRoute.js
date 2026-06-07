import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ auth, allowedRole, children }) {
  if (!auth) {
    return <Navigate to="/login" replace />;
  }

  if (auth.role !== allowedRole) {
    return <Navigate to={auth.role === "admin" ? "/admin" : "/dashboard"} replace />;
  }

  return children;
}

export default ProtectedRoute;