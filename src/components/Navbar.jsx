import { Search, Bell, ChevronDown } from "lucide-react";

import "./Navbar.css";

function Navbar() {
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

        <div className="navbar-profile">
          <div className="navbar-avatar">HK</div>

          <div className="navbar-user-info">
            <h4>Hamid Khan</h4>
            <span>Personal Account</span>
          </div>

          <ChevronDown size={16} />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
