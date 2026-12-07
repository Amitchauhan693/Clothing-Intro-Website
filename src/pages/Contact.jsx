import React, { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLayerGroup,
  FaCommentDots,
  FaMapMarkerAlt,
  FaInstagram,
  FaFacebookF,
  FaPinterestP,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import "./Contact.css";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
  };

  const socialLinks = [
    { icon: <FaInstagram />, url: "https://instagram.com/" },
    { icon: <FaFacebookF />, url: "https://facebook.com/" },
    { icon: <FaPinterestP />, url: "https://pinterest.com/" },
    { icon: <FaYoutube />, url: "https://youtube.com/" },
    { icon: <FaXTwitter />, url: "https://x.com/" },
  ];

  return (
    <section className="rare-contact">

      <div className="contact-image-panel">

        <div className="contact-image-overlay"></div>

        <div className="contact-info-content">

          <h2>GET IN TOUCH</h2>

          <p className="contact-intro">
            Have a question? Our team is here to help.
          </p>

          <div className="contact-detail">
            <span className="contact-icon">
              <FaEnvelope />
            </span>
            <div>
              <h4>Email</h4>
              <p>support@rareluxe.com</p>
            </div>
          </div>

          <div className="contact-detail">
            <span className="contact-icon">
              <FaPhone />
            </span>
            <div>
              <h4>Phone</h4>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="contact-detail">
            <span className="contact-icon">
              <FaMapMarkerAlt />
            </span>
            <div>
              <h4>Location</h4>
              <p>Vadodara Gujarat India</p>
            </div>
          </div>

          <div className="contact-social-area">
            <p>LET'S STAY CONNECTED</p>

            <div className="contact-social-icons">
              {socialLinks.map((item, index) => (
                <a
                  key={index}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>

      <div className="contact-form-panel">

        <div className="contact-form-heading">
          <p>WE WOULD LOVE TO HEAR FROM YOU</p>

          <h1>CONTACT US</h1>

          <div className="contact-heading-line">
            <span>✦</span>
          </div>
        </div>

        <form className="rare-contact-form" onSubmit={handleSubmit}>

          <div className="contact-input-box">
            <FaUser />
            <input
              type="text"
              placeholder="Your Name"
              required
            />
          </div>

          <div className="contact-input-box">
            <FaEnvelope />
            <input
              type="email"
              placeholder="Name@example.com"
              pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.com$"
              title="Please enter a valid .com email address"
              required
            />
          </div>

          <div className="contact-input-box">
            <FaPhone />
            <input
              type="tel"
              placeholder="Mobile Number"
              pattern="[0-9]{10}"
              maxLength="10"
              onInput={(e) => {
                e.target.value = e.target.value.replace(/[^0-9]/g, "");
              }}
              required
            />
          </div>

          <div className="contact-input-box">
            <FaLayerGroup />
            <input
              type="text"
              placeholder="Subject"
              required
            />
          </div>

          <div className="contact-input-box message-box">
            <FaCommentDots />
            <textarea
              rows="4"
              placeholder="Your Message"
              required
            />
          </div>

          <button type="submit" className="contact-submit-btn">
            SEND MESSAGE <span>→</span>
          </button>

          {submitted && (
            <p className="contact-success">
              Thank you! Your message has been received.
            </p>
          )}

        </form>

      </div>

    </section>
  );
}

export default Contact;