import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import './Header.css';

const WL_KEY = 'rareluxe_wishlist';

const countWishlist = () => {
  try {
    return JSON.parse(localStorage.getItem(WL_KEY) || '[]').length;
  } catch {
    return 0;
  }
};

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [wishCount, setWishCount] = useState(countWishlist());
  const location = useLocation();

  const isHome = location.pathname === '/';

  const menuItems = [
    ['Home', '/'],
    ['Gallery', '/gallery'],
    ['Brands', '/brands'],
    ['Product', '/products'],
    ['About', '/about'],
    ['FAQs', '/faqs'],
    ['Contact', '/contact']
  ];

  // page badalte hi menu band
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Esc dabane par band
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // wishlist count live rakho (ProductViewer jab bhi ♡ dabaye)
  useEffect(() => {
    const update = () => setWishCount(countWishlist());
    window.addEventListener('rareluxe-wishlist', update);
    window.addEventListener('storage', update);
    return () => {
      window.removeEventListener('rareluxe-wishlist', update);
      window.removeEventListener('storage', update);
    };
  }, []);

  return (
    <>
      <header className={`luxury-header ${isHome ? 'header-home' : ''}`}>

        {/* Left Side */}
        <div className="header-left">

          <button
            type="button"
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

          <Link to="/wishlist" className="header-item header-icon" aria-label="Wishlist">
            ♡
            {wishCount > 0 && <span className="header-badge">{wishCount}</span>}
          </Link>

          <Link to="/profile" className="header-item header-icon" aria-label="Profile">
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
          type="button"
          className="sidebar-close"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
        >
          ✕
        </button>

        <h2>RARE LUXE</h2>

        <nav>
          {menuItems.map(([name, path]) => (
            <NavLink
              key={name}
              to={path}
              end={path === '/'}
              onClick={() => setMenuOpen(false)}
            >
              {name}
            </NavLink>
          ))}
        </nav>

      </div>
    </>
  );
}

export default Header;