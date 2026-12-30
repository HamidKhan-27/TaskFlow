import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  ListTodo,
  CalendarDays,
  Settings,
} from "lucide-react";
import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-section">
        <span className="sidebar-label">WORKSPACE</span>

        <nav className="sidebar-nav">
          <NavLink to="/" end className="sidebar-link">
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink to="/tasks" className="sidebar-link">
            <ListTodo size={19} />
            <span>My Tasks</span>
          </NavLink>

          <NavLink to="/calendar" className="sidebar-link">
            <CalendarDays size={19} />
            <span>Calendar</span>
          </NavLink>

          <NavLink to="/settings" className="sidebar-link">
            <Settings size={19} />
            <span>Settings</span>
          </NavLink>
        </nav>
      </div>

      <div className="sidebar-bottom">
        <div className="sidebar-tip">
          <span>✦ Daily reminder</span>
          <p>Small steps lead to big achievements.</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
