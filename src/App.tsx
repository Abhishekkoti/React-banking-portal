import { Navigate, Route, Routes } from "react-router-dom";
import Login from "./features/auth/Login";
import Otp from "./features/auth/Otp";
import Dashboard from "./features/dashboard/Dashboard";
import Transactions from "./features/transactions/Transactions";
import Transfer from "./features/transfer/Transfer";
import { ProtectedRoute } from "./routes/ProtectedRoute";
import AppShell from "./layout/AppShell";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      <Route path="/login" element={<Login />} />
      <Route path="/otp" element={<Otp />} />

      <Route
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/transfer" element={<Transfer />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
