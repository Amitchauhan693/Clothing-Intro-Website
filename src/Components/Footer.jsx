import React from "react";
import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaFacebook,
  FaPinterest,
  FaYoutube
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import "./Footer.css";

// Background image: public/rl-bg.png  (na mile to public/brands/rl-bg.png)
// CSS me nahi, yahan se lagti hai, isliye "Can't resolve" error nahi aata.
const PUB = process.env.PUBLIC_URL || "";
const FOOTER_BG = `url(${PUB}/rl-bg.png), url(${PUB}/brands/rl-bg.png)`;

function Footer() {
  const socialLinks = [
    { name: "Instagram", url: "https://www.instagram.com/", icon: <FaInstagram /> },
    { name: "Facebook", url: "https://www.facebook.com/", icon: <FaFacebook /> },
    { name: "Pinterest", url: "https://www.pinterest.com/", icon: <FaPinterest /> },
    { name: "YouTube", url: "https://www.youtube.com/", icon: <FaYoutube /> },
    { name: "X", url: "https://x.com/", icon: <FaXTwitter /> },
  ];

  return (
    <footer
      className="luxury-footer"
      style={{ position: "relative", overflow: "hidden", isolation: "isolate" }}
    >

      {/* BACKGROUND IMAGE */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: -2,
          backgroundImage: FOOTER_BG,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* DARK OVERLAY (text saaf padhne ke liye; halka karna ho to 0.55/0.7 kam karo) */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: -1,
          background:
            "linear-gradient(180deg, rgba(5, 14, 26, 0.55), rgba(5, 14, 26, 0.7))",
        }}
      />

      <div
        className="container-fluid footer-wide-wrapper"
        style={{ position: "relative", zIndex: 1 }}
      >
        <div className="footer-surface">

          <div className="row g-4 align-items-start">

            {/* BRAND SECTION */}
            <div className="col-lg-5 col-md-12">
              <div className="footer-brand-center">

                <img
                  src="/rare-luxe-logo.webp"
                  className="footer-logo"
                  alt="Rare Luxe"
                />

                <p className="footer-tagline">
                  Luxury is not just what you wear. It is how you express yourself.
                </p>

                <div className="footer-more-details">
                  <p>
                    Curating timeless luxury labels, refined everyday pieces,
                    and seasonal drops.
                  </p>

                  <div className="footer-meta-list">
                    <span>Curated Fashion Edit</span>
                    <span>•</span>
                    <span>Mon – Sat, 10 AM – 7 PM</span>
                    <span>•</span>
                    <span>hello@rareluxe.com</span>
                  </div>
                </div>

              </div>
            </div>

            {/* EXPLORE */}
            <div className="col-lg-2 col-sm-4 col-6">
              <h5 className="footer-heading">EXPLORE</h5>

              <div className="footer-links">
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/brands">Brands</Link>
                <Link to="/products">Products</Link>
              </div>
            </div>

            {/* SUPPORT */}
            <div className="col-lg-2 col-sm-4 col-6">
              <h5 className="footer-heading">SUPPORT</h5>

              <div className="footer-links">
                <Link to="/contact">Contact Us</Link>
                <Link to="/faqs">FAQs</Link>
                <Link to="/gallery">Gallery</Link>
              </div>
            </div>

            {/* SOCIAL MEDIA */}
            <div className="col-lg-3 col-sm-4 col-12">
              <h5 className="footer-heading">FOLLOW US</h5>

              <div className="social-icons">
                {socialLinks.map((item) => (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.name}
                    title={item.name}
                    className="footer-social-btn"
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>

          </div>

          <div className="footer-divider"></div>

          <p className="copyright">
            © 2026 RARE LUXE. All Rights Reserved.
          </p>

        </div>
      </div>
    </footer>
  );
}

export default Footer;