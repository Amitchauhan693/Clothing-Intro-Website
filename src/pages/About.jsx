import React from "react";

function About() {
  return (
    <section className="section-padding">
      <div className="container">
        <div className="row align-items-center g-5">

          <div className="col-md-6">
            <img
              className="about-image"
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8"
              alt="Fashion Store"
            />
          </div>

          <div className="col-md-6">
            <p className="gold-text">OUR STORY</p>

            <h1 className="section-title">
              ABOUT RARE LUXE
            </h1>

            <p>
              RARE LUXE is a premium fashion discovery destination
              created for people who believe that style is a form
              of self-expression.
            </p>

            <p>
              We bring together iconic fashion brands, timeless
              designs and modern trends in one place.
            </p>

            <h4 className="gold-heading">Our Mission</h4>
            <p>
              To make discovering premium fashion simple,
              inspiring and accessible.
            </p>

            <h4 className="gold-heading">Our Vision</h4>
            <p>
              To become a destination for people who appreciate
              quality, confidence and timeless style.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;