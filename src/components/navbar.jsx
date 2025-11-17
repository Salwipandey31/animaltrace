import React from "react";
import "./Navbar.css";
import logo from "../assets/logo.png";
 // your brown logo


const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-logo">
  <img src={logo} alt="Logo" className="nav-logo-img" />
  <span className="nav-title">AnimalTrace</span>
</div>


      <ul className="nav-links">
        <li>About</li>
        
        <li>Scan QR</li>
        
        <li>Dashboard</li>
        <li>Contact</li>
      </ul>
    </nav>
  );
};

export default Navbar;
