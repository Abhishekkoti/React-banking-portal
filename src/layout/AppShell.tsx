import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../state/auth/AuthContext";

export default function AppShell() {
  const { auth, logout } = useAuth();

  return (
    <>
      <div className="nav">
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <strong>Chase</strong>
          <span className="badge">{auth.role.toUpperCase()}</span>
        </div>

        <div className="navLinks">
          <NavLink className={({ isActive }) => `link ${isActive ? "active" : ""}`} to="/dashboard">
            Dashboard
          </NavLink>
          <NavLink className={({ isActive }) => `link ${isActive ? "active" : ""}`} to="/transactions">
            Transactions
          </NavLink>
          <NavLink className={({ isActive }) => `link ${isActive ? "active" : ""}`} to="/transfer">
            Transfer
          </NavLink>

          <span className="small">{auth.userEmail ?? ""}</span>
          <button className="btn secondary" onClick={logout}>Logout</button>
        </div>
      </div>

      <div className="container">
        <Outlet />
      </div>
    </>
  );
}
