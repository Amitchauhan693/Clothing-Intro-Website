import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  const menuItems = [
    ['Home', '/'],
    ['Gallery', '/gallery'],
    ['Brands', '/brands'],
    ['Collections', '/products'],
    ['About', '/about'],
    ['FAQs', '/faqs'],
    ['Contact', '/contact']
  ];

  return (
    <>
      <header className={`luxury-header ${isHome ? 'header-home' : ''}`}>

        {/* Left Side */}
        <div className="header-left">

          <button
            className="header-item menu-btn"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <span className="menu-icon">☰</span>
            <span>Menu</span>
          </button>

          <button className="header-item search-btn">
            <span className="search-icon">⌕</span>
            <span>Search</span>
          </button>

        </div>

        {/* Center Logo */}
        <Link to="/" className="header-logo">
          RARE LUXE
        </Link>

        {/* Right Side */}
        <div className="header-right">

          <Link to="/contact" className="header-item contact-link">
            Contact Us
          </Link>

          <Link to="/wishlist" className="header-item header-icon">
            ♡
          </Link>

          <Link to="/profile" className="header-item header-icon">
            ♙
          </Link>

        </div>

      </header>

      {/* Sidebar Overlay */}
      <div
        className={`sidebar-overlay ${menuOpen ? 'active' : ''}`}
        onClick={() => setMenuOpen(false)}
      ></div>

      {/* Sidebar */}
      <div className={`luxury-sidebar ${menuOpen ? 'sidebar-open' : ''}`}>

        <button
          className="sidebar-close"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
        >
          ✕
        </button>

        <h2>RARE LUXE</h2>

        <nav>
          {menuItems.map(([name, path]) => (
            <Link
              key={name}
              to={path}
              onClick={() => setMenuOpen(false)}
            >
              {name}
            </Link>
          ))}
        </nav>

      </div>
    </>
  );
}

export default Header;