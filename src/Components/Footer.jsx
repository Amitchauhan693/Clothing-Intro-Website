import React from "react";
import { Link } from "react-router-dom";

import {
  FaInstagram,
  FaFacebook,
  FaPinterest,
  FaYoutube,
  FaHome,
  FaInfoCircle,
  FaTags,
  FaThLarge,
  FaHeadset,
  FaQuestionCircle,
  FaImages,
  FaRegClock,
  FaEnvelope,
  FaGem
} from "react-icons/fa";

import { FaXTwitter } from "react-icons/fa6";

import "./Footer.css";

const PUB = process.env.PUBLIC_URL || "";

function Footer() {

  const socialLinks = [
    {
      name: "Instagram",
      url: "https://www.instagram.com/",
      icon: <FaInstagram />
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/",
      icon: <FaFacebook />
    },
    {
      name: "Pinterest",
      url: "https://www.pinterest.com/",
      icon: <FaPinterest />
    },
    {
      name: "YouTube",
      url: "https://www.youtube.com/",
      icon: <FaYoutube />
    },
    {
      name: "X",
      url: "https://x.com/",
      icon: <FaXTwitter />
    }
  ];

  return (

    <footer className="luxury-footer">

      {/* GOLDEN WAVE DESIGN */}

      <div className="footer-wave">

        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >

          <path
            d="M0,10
               C240,80 480,35 650,40
               Q720,45 790,40
               C960,35 1200,80 1440,10
               L1440,100
               L0,100 Z"
            fill="#f5efe3"
          />

          <path
            d="M0,10
               C240,80 480,35 650,40
               Q720,45 790,40
               C960,35 1200,80 1440,10"
            fill="none"
            stroke="#c5a059"
            strokeWidth="4"
          />

        </svg>

        {/* CENTER LOGO */}

        <div className="footer-wave-logo">

          <img
            src={`${PUB}/rare-luxe-logo.webp`}
            alt="RARE LUXE"
            width="256"
            height="256"
          />

        </div>

      </div>

      {/* MAIN FOOTER CONTENT */}

      <div className="footer-wide-wrapper">

        <div className="footer-surface">

          <div className="footer-grid">

            {/* BRAND SECTION */}

            <div className="footer-brand-center">

              <div className="footer-brand-logo-box">

                <img
                  src={`${PUB}/rare-luxe-logo.webp`}
                  className="footer-logo"
                  alt="Rare Luxe logo"
                  width="256"
                  height="256"
                  loading="lazy"
                  decoding="async"
                />

              </div>

              <p className="footer-brand-name">
                RARE LUXE
              </p>

              <p className="footer-tagline">
                Luxury is not just what you wear.
                It is how you express yourself.
              </p>

              <div className="footer-gold-line"></div>

              <div className="footer-more-details">

                <p>
                  Curating timeless luxury labels,
                  refined everyday pieces, and
                  seasonal drops.
                </p>

              </div>

            </div>

            {/* EXPLORE SECTION */}

            <div className="footer-column">

              <h5 className="footer-heading">
                EXPLORE
              </h5>

              <nav className="footer-links" aria-label="Explore">

                <Link to="/">
                  <FaHome />
                  Home
                </Link>

                <Link to="/about">
                  <FaInfoCircle />
                  About
                </Link>

                <Link to="/brands">
                  <FaTags />
                  Brands
                </Link>

                <Link to="/products">
                  <FaThLarge />
                  Products
                </Link>

              </nav>

            </div>

            {/* SUPPORT SECTION */}

            <div className="footer-column">

              <h5 className="footer-heading">
                SUPPORT
              </h5>

              <nav className="footer-links" aria-label="Support">

                <Link to="/contact">
                  <FaHeadset />
                  Contact Us
                </Link>

                <Link to="/faqs">
                  <FaQuestionCircle />
                  FAQs
                </Link>

                <Link to="/gallery">
                  <FaImages />
                  Gallery
                </Link>

              </nav>

            </div>

            {/* SOCIAL MEDIA SECTION */}

            <div className="footer-column footer-social-column">

              <h5 className="footer-heading">
                FOLLOW US
              </h5>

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

          {/* GOLDEN DIVIDER */}

          <div className="footer-divider"></div>

          {/* BRAND INFORMATION */}

          <div className="footer-benefits">

            <div className="footer-benefit">

              <FaGem className="footer-benefit-icon" />

              <div>

                <h5>Curated Fashion</h5>

                <p>Premium Luxury Collection</p>

              </div>

            </div>

            <div className="footer-benefit">

              <FaRegClock className="footer-benefit-icon" />

              <div>

                <h5>Working Hours</h5>

                <p>Mon – Sat, 10 AM – 7 PM</p>

              </div>

            </div>

            <div className="footer-benefit">

              <FaEnvelope className="footer-benefit-icon" />

              <div>

                <h5>Contact Us</h5>

                <a href="mailto:hello@rareluxe.com">
                  hello@rareluxe.com
                </a>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* COPYRIGHT SECTION */}

      <div className="footer-copyright-bar">

        <p className="copyright">

          © 2026 RARE LUXE. All Rights Reserved.

        </p>

      </div>

    </footer>

  );

}

export default Footer;