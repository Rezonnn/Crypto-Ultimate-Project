
import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar: React.FC = () => {
  return (
    <aside className="sidebar">
      <nav>
        <NavLink to="/" end className="nav-item">
          Dashboard
        </NavLink>
        <NavLink to="/alerts" className="nav-item">
          Alerts
        </NavLink>
        <NavLink to="/settings" className="nav-item">
          Settings
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
