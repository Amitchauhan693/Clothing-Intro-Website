import React from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaFacebook, FaPinterest, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import "./Footer.css";

function Footer() {
  const socialLinks = [ 
    {
      name: "Instagram",
      url: "https://www.instagram.com/",
      icon: <FaInstagram />,
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/",
      icon: <FaFacebook />,
    },
    {
      name: "Pinterest",
      url: "https://www.pinterest.com/",
      icon: <FaPinterest />,
    },
    {
      name: "YouTube",
      url: "https://www.youtube.com/",
      icon: <FaYoutube />,
    },
    {
      name: "X",
      url: "https://x.com/",
      icon: <FaXTwitter />,
    },
  ];

  return (
    <footer className="luxury-footer">
      <div className="container-fluid footer-wide-wrapper">
        <div className="footer-surface">
          <div className="row g-3 align-items-center">

            {/* Left Side: Centered Logo, Tagline & Compact Details */}
            <div className="col-lg-5 col-md-12">
              <div className="footer-brand-center">
                <img
                  src="/rare-luxe-logo.webp"
                  className="footer-logo mb-2"
                  alt="Rare Luxe"
                />
                <p className="footer-tagline mb-2">
                  Luxury is not just what you wear. It is how you express yourself.
                </p>

                <div className="footer-more-details">
                  <p className="mb-1">
                    Curating timeless luxury labels, refined everyday pieces, and seasonal drops.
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

            {/* Right Side: EXPLORE, SUPPORT, FOLLOW US */}
            <div className="col-lg-2 col-sm-4">
              <h5 className="footer-heading">EXPLORE</h5>
              <div className="footer-links">
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/brands">Brands</Link>
                <Link to="/products">Products</Link>
              </div>
            </div>

            <div className="col-lg-2 col-sm-4">
              <h5 className="footer-heading">SUPPORT</h5>
              <div className="footer-links">
                <Link to="/contact">Contact Us</Link>
                <Link to="/faqs">FAQs</Link>
                <Link to="/gallery">Gallery</Link>
              </div>
            </div>

            <div className="col-lg-3 col-sm-4">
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

          <hr className="footer-divider" />

          <p className="copyright mb-0">
            © 2026 RARE LUXE. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;