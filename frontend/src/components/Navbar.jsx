import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";

import { AuthContext } from "../context/AuthContext";

import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const { logout } =
    useContext(AuthContext);

  const handleLogout = () => {
    logout();

    navigate("/");
  };

  return (
    <aside className="sidebar">
      <div>
        <h2 className="logo">
          📚 Library Access
        </h2>

        <div className="sidebar-links">
          <Link to="/dashboard">
            🏠 Dashboard
          </Link>

          <Link to="/books">
            📚 Books
          </Link>

          <Link to="/categories">
            📂 Categories
          </Link>

          <Link to="/issues">
            📖 Issues
          </Link>

          <Link to="/notifications">
            🔔 Notifications
          </Link>

          <Link to="/resources">
            💻 Resources
          </Link>

          <Link to="/profile">
            👤 Profile
          </Link>
        </div>
      </div>

      <button
        className="logout-button"
        onClick={handleLogout}
      >
        🚪 Logout
      </button>
    </aside>
  );
}

export default Navbar;