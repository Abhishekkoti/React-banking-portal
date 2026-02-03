import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../state/auth/AuthContext";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { auth } = useAuth();
  const location = useLocation();

  if (!auth.isAuthed) {
    if (auth.mfaPending && location.pathname !== "/otp") return <Navigate to="/otp" replace />;
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}
