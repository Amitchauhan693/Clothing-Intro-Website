import React from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaShoppingBag, FaSearch } from "react-icons/fa";

function Header() {
  return (
    <nav className="navbar navbar-expand-lg luxury-navbar sticky-top">
      <div className="container">

        <Link className="navbar-brand brand-logo" to="/">
          <img src="/rare-luxe-logo.webp" alt="RARE LUXE" />
        </Link>

        <button
          className="navbar-toggler bg-warning"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">

          <ul className="navbar-nav mx-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">About</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/brands">Brands</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/products">Collections</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/gallery">Gallery</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/faqs">FAQs</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contact">Contact</Link>
            </li>

          </ul>

          <div className="nav-icons">
            <FaSearch />
            <FaHeart />
            <FaShoppingBag />
          </div>

        </div>
      </div>
    </nav>
  );
}

export default Header;