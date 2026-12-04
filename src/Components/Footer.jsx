import React from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaFacebook, FaPinterest, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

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
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  title={item.name}
                >
                  {item.icon}
                </a>
              ))}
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