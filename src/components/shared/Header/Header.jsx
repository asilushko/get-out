import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Header.css";

function Header({ sticky = true, className = "" }) {
  const [open, setOpen] = useState(false);

  return (
   <header class="header">
  <div class="container header-content">
    <div class="logo">CODIFY</div>

    <nav class="nav">
            <nav className="nav-links">
          <NavLink to="/" className="nav-item">
           <h1> Home</h1>
          </NavLink>
          <NavLink to="/about" className="nav-item">
          <h1>  About</h1>
          </NavLink>
          <NavLink to="/contact" className="nav-item">
      <h1>      Contact</h1>
          </NavLink>
        </nav>
    </nav>

    <button class="btn">Get Started</button>

    <div class="menu-btn">☰</div>
  </div>
</header>

  );
}

export default Header;
