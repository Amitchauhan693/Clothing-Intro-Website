import React from 'react';

function About() {
  return (
    <section className="about-section section-padding" id="about">
      <div className="container">
        <div className="row align-items-center">

          <div className="col-md-6">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900"
              className="img-fluid about-img"
              alt="Fashion Store"
            />
          </div>

          <div className="col-md-6 about-content">
            <span className="section-label">OUR STORY</span>
            <h2>Fashion Is More Than Just Clothing.</h2>

            <p>
              Welcome to THREADORA, where fashion meets confidence.
              We believe everyone deserves to express their personality
              through their unique style.
            </p>

            <p>
              Our mission is to bring modern, comfortable and stylish
              fashion to everyone.
            </p>

            <button className="btn btn-dark">Discover More</button>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;