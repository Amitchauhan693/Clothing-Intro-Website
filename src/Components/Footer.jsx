import React from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaFacebook, FaPinterest } from "react-icons/fa";

function Footer() {
  return (
    <footer className="luxury-footer">
      <div className="container">

        <div className="row g-4">

          <div className="col-md-4">
            <img
              src="/rare-luxe-logo.webp"
              className="footer-logo"
              alt="Rare Luxe"
            />

            <p>
              Luxury is not just what you wear.
              It is how you express yourself.
            </p>
          </div>

          <div className="col-md-2">
            <h5>EXPLORE</h5>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/brands">Brands</Link>
            <Link to="/products">Products</Link>
          </div>

          <div className="col-md-3">
            <h5>SUPPORT</h5>
            <Link to="/contact">Contact Us</Link>
            <Link to="/faqs">FAQs</Link>
            <Link to="/gallery">Gallery</Link>
          </div>

          <div className="col-md-3">
            <h5>FOLLOW US</h5>

            <div className="social-icons">
              <FaInstagram />
              <FaFacebook />
              <FaPinterest />
            </div>
          </div>

        </div>

        <hr />

        <p className="copyright">
          © 2026 RARE LUXE. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;