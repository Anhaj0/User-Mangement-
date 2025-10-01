import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/Auth.jsx";

export default function Navbar() {
  const nav = useNavigate();
  const { user, logout } = useAuth();

  return (
    <div className="panel" style={{ marginBottom: 12 }}>
      <div className="hstack" style={{ justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        <div className="hstack" style={{ gap: 16, flexWrap: "wrap" }}>
          <b>User Management</b>
          {!user && (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup">Signup</Link>
              <Link to="/password">Forgot/Reset</Link>
            </>
          )}
          {user && (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/profile">Profile</Link>
              <Link to="/search">Search</Link>
              <Link to="/chat">Chat</Link>
              {user.role === "ADMIN" && (
                <>
                  <Link to="/roles">Roles</Link>
                  <Link to="/deactivate">Deactivate</Link>
                </>
              )}
            </>
          )}
        </div>
        <div className="hstack" style={{ gap: 10 }}>
          {user ? (
            <>
              <span className="badge">Logged in: {user.name} ({user.role})</span>
              <button className="secondary" onClick={() => { logout(); nav("/login"); }}>
                Logout
              </button>
            </>
          ) : (
            <span className="muted">Not signed in</span>
          )}
        </div>
      </div>
    </div>
  );
}
