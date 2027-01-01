// Navbar.jsx
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Bell, ChevronDown, LogOut, UserRound } from "lucide-react";

import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const profileRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const displayName = currentUser?.displayName || "User";
  const email = currentUser?.email || "";

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-mark">T</span>
        <h2>
          TaskFlow<span>.</span>
        </h2>
      </div>

      <div className="navbar-search">
        <Search size={18} />
        <input type="text" placeholder="Search your tasks..." />
        <span className="search-shortcut">⌘ K</span>
      </div>

      <div className="navbar-actions">
        <button className="notification-btn">
          <Bell size={20} />
          <span className="notification-dot" />
        </button>

        <div className="navbar-profile-wrapper" ref={profileRef}>
          <button
            className="navbar-profile"
            aria-label="Open profile menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <div className="navbar-avatar">
              {currentUser?.photoURL ? (
                <img src={currentUser.photoURL} alt="Profile" />
              ) : (
                displayName.charAt(0).toUpperCase()
              )}
            </div>

            <ChevronDown
              size={18}
              className={menuOpen ? "profile-chevron open" : "profile-chevron"}
            />
          </button>

          {menuOpen && (
            <div className="navbar-dropdown">
              <div className="dropdown-user-info">
                <div className="dropdown-avatar">
                  {currentUser?.photoURL ? (
                    <img src={currentUser.photoURL} alt="Profile" />
                  ) : (
                    displayName.charAt(0).toUpperCase()
                  )}
                </div>

                <div className="dropdown-user-details">
                  <strong>{displayName}</strong>
                  <span>{email}</span>
                  <small>Personal Account</small>
                </div>
              </div>

              <div className="dropdown-divider" />

              <button
                onClick={() => {
                  setMenuOpen(false);
                  navigate("/settings");
                }}
              >
                <UserRound size={16} />
                Settings
              </button>

              <button className="dropdown-logout" onClick={handleLogout}>
                <LogOut size={16} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
