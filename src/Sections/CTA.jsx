import React from 'react';
import { Link } from 'react-router-dom';

function CTA() {
  return (
    <section className="cta-section">
      <div className="container text-center">

        <span>YOUR STYLE, YOUR STORY</span>

        <h2>Upgrade Your Wardrobe Today.</h2>

        <p>Discover the latest collection and redefine your fashion.</p>

        <Link to="/products" className="btn btn-light">
          Shop Collection →
        </Link>

      </div>
    </section>
  );
}

export default CTA;