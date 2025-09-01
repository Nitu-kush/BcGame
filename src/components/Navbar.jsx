import React from "react";
import "./Navbar.css"; 

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">⚽BC GAME</div>
      <ul className="nav-links">
        <li>
          <a href="#">Home</a>
        </li>

        <li>
          <a href="#">Our Games</a>
        </li>

        <li>
          <a href="#">About Us</a>
        </li>

        <li>
          <a href="#">FAQs</a>
        </li>

        <button className="nav-btn">Contact Us</button>
      </ul>
    </nav>
  );
}

export default Navbar;
