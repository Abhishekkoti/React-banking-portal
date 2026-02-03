import React, { createContext, useContext, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fakeApi } from "../../services/fakeApi";

type Role = "customer" | "admin";

type AuthState = {
  isAuthed: boolean;
  role: Role;
  userEmail: string | null;
  mfaPending: boolean;
};

type AuthContextType = {
  auth: AuthState;
  startLogin: (email: string, password: string) => Promise<void>;
  verifyOtp: (otp: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

const STORAGE_KEY = "bank_portal_auth";

function loadAuth(): AuthState {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return { isAuthed: false, role: "customer", userEmail: null, mfaPending: false };
  try {
    return JSON.parse(raw) as AuthState;
  } catch {
    return { isAuthed: false, role: "customer", userEmail: null, mfaPending: false };
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const [auth, setAuth] = useState<AuthState>(() => loadAuth());

  const persist = (next: AuthState) => {
    setAuth(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const startLogin = async (email: string, password: string) => {
    const res = await fakeApi.login(email, password);
    persist({
      isAuthed: false,
      role: res.role,
      userEmail: email,
      mfaPending: true
    });
    navigate("/otp");
  };

  const verifyOtp = async (otp: string) => {
    const res = await fakeApi.verifyOtp(otp);
    if (!res.ok) throw new Error("Invalid OTP");
    persist({
      isAuthed: true,
      role: auth.role,
      userEmail: auth.userEmail,
      mfaPending: false
    });
    navigate("/dashboard");
  };

  const logout = () => {
    persist({ isAuthed: false, role: "customer", userEmail: null, mfaPending: false });
    navigate("/login");
  };

  const value = useMemo(() => ({ auth, startLogin, verifyOtp, logout }), [auth]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
