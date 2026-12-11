import React from "react";
import Reveal from "../Components/Reveal";
import "./About.css";

function About() {
  return (
    <section className="about-section">
      <div className="container">

        {/* Top Row: Left mein Balanced Photo, Right mein Clean OUR STORY */}
        <div className="row align-items-center g-4 mb-5">

          {/* Left Side: Balanced Width & Height Photo */}
          <div className="col-lg-7">
            <Reveal className="about-photo-box">
              <img
                className="about-image"
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=70"
                alt="Inside a premium fashion boutique curated by RARE LUXE"
                width="1400"
                height="900"
                loading="lazy"
                decoding="async"
              />
            </Reveal>
          </div>

          {/* Right Side: Clean OUR STORY Text */}
          <div className="col-lg-5">
            <Reveal className="about-story-plain">
              <span className="gold-text story-badge mb-3">OUR STORY</span>
              <h2 className="section-title about-heading mb-3">
                ABOUT RARE LUXE
              </h2>
              <p className="mb-3">
                RARE LUXE is a premium fashion discovery destination
                created for people who believe that style is a form
                of self-expression.
              </p>
              <p className="mb-0">
                We bring together iconic fashion brands, timeless
                designs and modern trends in one place.
              </p>
            </Reveal>
          </div>

        </div>

        {/* Bottom Row: Clean Mission & Vision (Without Card) */}
        <div className="row g-4">
          <div className="col-md-6">
            <Reveal className="mv-plain">
              <div className="mv-divider" />
              <h4 className="gold-heading mb-2">Our Mission</h4>
              <p className="mb-3">
                To make discovering premium fashion simple, inspiring, and
                accessible by curating statement pieces that blend everyday
                comfort with refined luxury.
              </p>
              <ul className="mv-points mb-0">
                <li>Handpicked collections across timeless classics and contemporary trends</li>
                <li>Seamless browsing experience focused on quality, fit, and detail</li>
                <li>Empowering personal expression without overwhelming choices</li>
              </ul>
            </Reveal>
          </div>

          <div className="col-md-6">
            <Reveal className="mv-plain" delay={120}>
              <div className="mv-divider" />
              <h4 className="gold-heading mb-2">Our Vision</h4>
              <p className="mb-3">
                To become a trusted global destination for individuals who
                value lasting craftsmanship, quiet confidence, and enduring
                style over fast-fading fads.
              </p>
              <ul className="mv-points mb-0">
                <li>Setting a high benchmark for curated luxury discovery</li>
                <li>Celebrating versatile silhouettes designed to stay relevant year after year</li>
                <li>Building a community rooted in authenticity and refined taste</li>
              </ul>
            </Reveal>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;