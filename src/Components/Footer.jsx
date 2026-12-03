import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaInstagram,
  FaFacebook,
  FaWhatsapp
} from 'react-icons/fa';

function Footer() {
  return (
    <footer className="footer-section">

      <div className="container">

        <div className="row py-5">

          <div className="col-md-4">
            <h2 className="footer-logo">THREADORA<span>.</span></h2>
            <p>
              Wear your style. Define your identity.
              Discover premium fashion with us.
            </p>
          </div>

          <div className="col-md-4">
            <h5>Quick Links</h5>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/products">Products</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="col-md-4">
            <h5>Follow Us</h5>

            <div className="social-icons">
              <a href="https://instagram.com" aria-label="Instagram"><FaInstagram /></a>
              <a href="https://facebook.com" aria-label="Facebook"><FaFacebook /></a>
              <a href="https://whatsapp.com" aria-label="WhatsApp"><FaWhatsapp /></a>
            </div>
          </div>

        </div>

        <hr />

        <div className="text-center py-3">
          © 2026 THREADORA. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;