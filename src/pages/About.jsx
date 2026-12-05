import React from "react";
import "./About.css";

function About() {
  return (
    <section className="section-padding about-section">
      <div className="container">

        {/* Top Row: Left mein Photo, Right mein ABOUT RARE LUXE */}
        <div className="row align-items-center g-4 mb-4">

          {/* Left Side: Sirf Photo */}
          <div className="col-lg-6">
            <div className="about-photo-box">
              <img
                className="about-image"
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8"
                alt="Fashion Store"
              />
            </div>
          </div>

          {/* Right Side: ABOUT RARE LUXE */}
          <div className="col-lg-6">
            <div className="about-right-content">
              <p className="gold-text mb-2">OUR STORY</p>
              <h1 className="section-title mb-3">ABOUT RARE LUXE</h1>
              <p className="mb-3">
                RARE LUXE is a premium fashion discovery destination
                created for people who believe that style is a form
                of self-expression.
              </p>
              <p className="mb-0">
                We bring together iconic fashion brands, timeless
                designs and modern trends in one place.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Row: Niche Our Mission aur Our Vision ke Cards */}
        <div className="row g-4">
          <div className="col-md-6">
            <div className="mv-card">
              <h4 className="gold-heading mb-2">Our Mission</h4>
              <p className="mb-0">
                To make discovering premium fashion simple,
                inspiring and accessible.
              </p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="mv-card">
              <h4 className="gold-heading mb-2">Our Vision</h4>
              <p className="mb-0">
                To become a destination for people who appreciate
                quality, confidence and timeless style.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;