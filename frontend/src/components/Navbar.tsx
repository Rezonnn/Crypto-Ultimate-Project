
import React, { useState } from "react";
import { setAuthToken } from "../api/client";

const Navbar: React.FC = () => {
  const [dark, setDark] = useState(true);

  const toggleTheme = () => {
    setDark((d) => !d);
    document.documentElement.setAttribute("data-theme", dark ? "light" : "dark");
  };

  const logout = () => {
    setAuthToken(null);
    window.location.reload();
  };

  return (
    <header className="navbar">
      <h1 className="navbar-title">Ultimate Crypto Analytics</h1>
      <div className="navbar-actions">
        <button onClick={toggleTheme}>{dark ? "Light Mode" : "Dark Mode"}</button>
        <button onClick={logout}>Logout</button>
      </div>
    </header>
  );
};

export default Navbar;
