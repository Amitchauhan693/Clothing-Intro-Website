import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === "/";

  const menuItems = [
    ["Home", "/"],
    ["About", "/about"],
    ["Brands", "/brands"],
    ["Collections", "/products"],
    ["Gallery", "/gallery"],
    ["FAQs", "/faqs"],
    ["Contact", "/contact"]
  ];

  return (
    <>
      <nav className={`navbar luxury-navbar ${isHome ? "home-navbar" : ""}`}>
        <div className="container">

          <Link className="navbar-brand brand-logo" to="/">
            <img src="/rare-luxe-logo.webp" alt="RARE LUXE" />
          </Link>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(true)}
          >
            <FaBars />
            <span>MENU</span>
          </button>

        </div>
      </nav>

      {menuOpen && (
        <div
          className="menu-overlay"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}

      <div className={`luxury-sidebar ${menuOpen ? "active" : ""}`}>

        <div className="sidebar-header">

          <h3>RARE LUXE</h3>

          <button onClick={() => setMenuOpen(false)}>
            <FaTimes />
          </button>

        </div>

        <div className="sidebar-links">

          {menuItems.map((item, index) => (
            <Link
              key={index}
              to={item[1]}
              onClick={() => setMenuOpen(false)}
            >
              <span>0{index + 1}</span>
              {item[0]}
            </Link>
          ))}

        </div>

        <div className="sidebar-footer">
          LUXURY IS FOREVER.
        </div>

      </div>
    </>
  );
}

export default Header;