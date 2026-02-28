import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/image.png"
import "./Navbar.css";

const Navbar = ({ darkMode, setDarkMode }) => {
  return (
    <nav className={`navbar ${darkMode ? "dark-mode" : ""}`}>
      <div className="navbar-left">
        <img
          src={logo}
          alt="SmartNews Logo"
          className="logo"
        />
        <span className="brand-name">SmartNews</span>
      </div>
      <ul className="navbar-links">
        <div className="tabs"><Link to="/">Home</Link></div>
        <div className="tabs"><Link to="/My Summaries">My Summaries</Link></div>
      </ul>
      <div className="navbar-right">
        <button className={`mode${darkMode ? '' : ' light'}`} onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;


