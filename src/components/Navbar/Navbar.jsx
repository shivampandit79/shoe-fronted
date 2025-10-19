import React, { useState, useEffect } from "react";
import "./Navbar.css";
import { FaBars, FaTimes, FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  // Disable scroll when menu open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [open]);

  const handleLinkClick = () => {
    setOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="logo">
        Shoe<span>Spot</span>
      </div>

      {/* Navigation Links */}
      <div className={`nav-links ${open ? "active" : ""}`}>
        <Link to="/" onClick={handleLinkClick}>
          Home
        </Link>
        <Link to="/products" onClick={handleLinkClick}>
          Shop
        </Link>
        <Link to="/cart" onClick={handleLinkClick}>
          Cart
        </Link>
        <Link to="/contact" onClick={handleLinkClick}>
          Contact
        </Link>
      </div>

      {/* Icons Section */}
      <div className="icons">
        <FaShoppingCart className="cart" />
        <div className="hamburger" onClick={() => setOpen(!open)}>
          {open ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* Overlay */}
      {open && <div className="nav-overlay" onClick={() => setOpen(false)}></div>}
    </nav>
  );
};

export default Navbar;
