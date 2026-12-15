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
import { supabase } from "../lib/supabaseClient";
import "./Contact.css";

function Contact() {
  const [notice, setNotice] = useState(null);
  const [loading, setLoading] = useState(false);

  // SUPABASE CONTACT DATABASE

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    const form = e.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();

    // Form Validation

    if (!name || !email || !phone || !subject || !message) {
      setNotice("Please fill in all required fields.");
      return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      setNotice("Please enter a valid 10-digit mobile number.");
      return;
    }

    setLoading(true);
    setNotice(null);

    try {
      const { error } = await supabase
        .from("contact_messages")
        .insert([
          {
            name: name,
            email: email,
            phone: phone,
            subject: subject,
            message: message,
          },
        ]);

      if (error) throw error;

      setNotice("Message submitted successfully!");

      console.log("Contact Message Saved To Supabase");

      form.reset();

    } catch (error) {
      console.error("Contact Database Error:", error.message);

      setNotice(
        "Failed to send message. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  const socialLinks = [
    {
      icon: <FaInstagram />,
      url: "https://instagram.com/",
      name: "Instagram",
    },
    {
      icon: <FaFacebookF />,
      url: "https://facebook.com/",
      name: "Facebook",
    },
    {
      icon: <FaPinterestP />,
      url: "https://pinterest.com/",
      name: "Pinterest",
    },
    {
      icon: <FaYoutube />,
      url: "https://youtube.com/",
      name: "YouTube",
    },
    {
      icon: <FaXTwitter />,
      url: "https://x.com/",
      name: "X",
    },
  ];

  return (
    <section className="rare-contact">

      {/* LEFT SIDE CONTACT INFORMATION */}

      <div className="contact-image-panel">

        <div className="contact-image-overlay"></div>

        <div className="contact-info-content">

          <h2>GET IN TOUCH</h2>

          <p className="contact-intro">
            Have a question? Our team is here to help.
          </p>

          {/* LIQUID GLASS CONTACT CARD */}

          <div className="contact-glass-card glass-panel">

            {/* EMAIL */}

            <div className="contact-detail">

              <span className="contact-icon">
                <FaEnvelope />
              </span>

              <div>
                <h4>Email</h4>

                <p>
                  <a href="mailto:support@rareluxe.com">
                    support@rareluxe.com
                  </a>
                </p>
              </div>

            </div>

            {/* PHONE */}

            <div className="contact-detail">

              <span className="contact-icon">
                <FaPhone />
              </span>

              <div>
                <h4>Phone</h4>

                <p>
                  <a href="tel:+919876543210">
                    +91 98765 43210
                  </a>
                </p>
              </div>

            </div>

            {/* LOCATION */}

            <div className="contact-detail">

              <span className="contact-icon">
                <FaMapMarkerAlt />
              </span>

              <div>
                <h4>Location</h4>
                <p>Vadodara Gujarat India</p>
              </div>

            </div>

            {/* SOCIAL MEDIA */}

            <div className="contact-social-area">

              <p>LET'S STAY CONNECTED</p>

              <div className="contact-social-icons">

                {socialLinks.map((item, index) => (
                  <a
                    key={index}
                    href={item.url}
                    aria-label={item.name}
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

      </div>

      {/* RIGHT SIDE CONTACT FORM */}

      <div className="contact-form-panel">

        <div className="contact-form-heading">

          <p>WE WOULD LOVE TO HEAR FROM YOU</p>

          <h1>CONTACT US</h1>

          <div className="contact-heading-line">
            <span>✦</span>
          </div>

        </div>

        {/* LIQUID GLASS FORM */}

        <form
          className="rare-contact-form contact-glass-form glass-panel"
          onSubmit={handleSubmit}
        >

          {/* NAME */}

          <div className="contact-input-box">

            <FaUser />

            <input
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Your Name"
              aria-label="Your Name"
              required
            />

          </div>

          {/* EMAIL */}

          <div className="contact-input-box">

            <FaEnvelope />

            <input
              type="email"
              name="email"
              autoComplete="email"
              placeholder="Name@example.com"
              aria-label="Email"
              pattern="[^@\s]+@[^@\s]+\.[^@\s]+"
              title="Please enter a valid email address"
              required
            />

          </div>

          {/* PHONE */}

          <div className="contact-input-box">

            <FaPhone />

            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              inputMode="tel"
              placeholder="Mobile Number (10 digits)"
              aria-label="Mobile Number"
              pattern="[0-9]{10}"
              title="Please enter a 10-digit mobile number"
              maxLength="10"
              onInput={(e) => {
                e.target.value = e.target.value.replace(
                  /[^0-9]/g,
                  ""
                );
              }}
              required
            />

          </div>

          {/* SUBJECT */}

          <div className="contact-input-box">

            <FaLayerGroup />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              aria-label="Subject"
              required
            />

          </div>

          {/* MESSAGE */}

          <div className="contact-input-box message-box">

            <FaCommentDots />

            <textarea
              name="message"
              rows="4"
              placeholder="Your Message"
              aria-label="Your Message"
              required
            />

          </div>

          {/* SUBMIT BUTTON */}

          <button
            type="submit"
            className="contact-submit-btn"
            disabled={loading}
          >
            {loading ? "SENDING..." : "SEND MESSAGE"}

            <span>→</span>
          </button>

          {/* SUCCESS / ERROR MESSAGE */}

          {notice && (
            <p
              className="contact-notice rl-notice"
              role="status"
              aria-live="polite"
            >
              {notice}
            </p>
          )}

        </form>

      </div>

    </section>
  );
}

export default Contact;