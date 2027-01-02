import { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Search, ChevronDown, LogOut, UserRound } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const urlSearch =
    location.pathname === "/tasks"
      ? new URLSearchParams(location.search).get("search") || ""
      : "";

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState(urlSearch);
  const profileRef = useRef(null);

  // SYNC SEARCH WHEN URL CHANGES
  const searchKey = `${location.pathname}${location.search}`;

  // CLOSE PROFILE DROPDOWN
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

  // USER INFORMATION
  const displayName = currentUser?.displayName || "User";
  const email = currentUser?.email || "";

  // NAVBAR SEARCH
  const handleSearchSubmit = (event) => {
    event.preventDefault();

    const query = searchQuery.trim();

    navigate(query ? `/tasks?search=${encodeURIComponent(query)}` : "/tasks");
  };

  // PROFILE SETTINGS
  const handleSettings = () => {
    setMenuOpen(false);
    navigate("/settings");
  };

  // LOGOUT
  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // PROFILE AVATAR
  const avatarContent = currentUser?.photoURL ? (
    <img src={currentUser.photoURL} alt="" />
  ) : (
    displayName.charAt(0).toUpperCase()
  );

  return (
    <nav className="navbar">
      {/* BRAND */}
      <div className="navbar-brand">
        <span className="brand-mark">T</span>
        <h2>
          TaskFlow<span>.</span>
        </h2>
      </div>

      {/* SEARCH */}
      <form className="navbar-search" onSubmit={handleSearchSubmit}>
        <Search size={18} strokeWidth={2} />
        <input
          key={searchKey}
          type="text"
          placeholder="Search your tasks..."
          aria-label="Search your tasks"
          defaultValue={urlSearch}
          onChange={(event) => setSearchQuery(event.target.value)}
        />
        <span className="search-shortcut">⌘ K</span>
      </form>

      {/* PROFILE */}
      <div className="navbar-actions">
        <div className="navbar-profile-wrapper" ref={profileRef}>
          <button
            type="button"
            className="navbar-profile"
            aria-label="Open profile menu"
            aria-expanded={menuOpen}
            aria-haspopup="true"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <div className="navbar-avatar">{avatarContent}</div>
            <ChevronDown
              size={18}
              className={menuOpen ? "profile-chevron open" : "profile-chevron"}
            />
          </button>

          {/* PROFILE DROPDOWN */}
          {menuOpen && (
            <div className="navbar-dropdown">
              <div className="dropdown-user-info">
                <div className="dropdown-avatar">{avatarContent}</div>
                <div className="dropdown-user-details">
                  <strong title={displayName}>{displayName}</strong>
                  <span title={email}>{email}</span>
                  <small>Personal Account</small>
                </div>
              </div>

              <div className="dropdown-divider" />

              <button type="button" onClick={handleSettings}>
                <UserRound size={17} />
                <span>Settings</span>
              </button>

              <button
                type="button"
                className="dropdown-logout"
                onClick={handleLogout}
              >
                <LogOut size={17} />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
