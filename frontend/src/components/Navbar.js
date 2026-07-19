import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <Link to="/" className="brand">CreatorHub</Link>
      <div className="nav-links">
        {user ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/calendar">Calendar</Link>
            <Link to="/analytics">Analytics</Link>
            <Link to="/cafes">Cafes</Link>
            <Link to="/outfits">Outfits</Link>
            <Link to="/ai/caption">AI Caption</Link>
            <Link to="/ai/email">AI Email</Link>
            <Link to="/portfolio">Portfolio</Link>
            {user.role === "admin" && <Link to="/admin">Admin</Link>}
            <button onClick={() => { logout(); navigate("/login"); }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup">Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
}
