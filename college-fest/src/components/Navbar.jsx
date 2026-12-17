import React from "react";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">
        FEST<span>O</span>
      </h2>

      <ul>
        <li>
          <a href="#home">Home</a>
        </li>
        <li>
          <a href="#events">Events</a>
        </li>
        <li>
          <a href="#schedule">Schedule</a>
        </li>
        <li>
          <a href="#gallery">Gallery</a>
        </li>
      </ul>

      <a href="#register" className="nav-btn">
        Register Now
      </a>
    </nav>
  );
}

export default Navbar;
