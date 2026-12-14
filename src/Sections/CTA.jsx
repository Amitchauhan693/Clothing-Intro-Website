import React from 'react';
import { Link } from 'react-router-dom';
import './CTA.css';

function CTA() {
  return (
    <section className="cta-section">
      <div className="container text-center cta-card glass-panel">

        <span className="cta-label">YOUR STYLE, YOUR STORY</span>

        <h2 className="cta-title">Upgrade Your Wardrobe Today.</h2>

        <p className="cta-text">
          Discover the latest collection and redefine your fashion.
        </p>

        <Link to="/products" className="cta-btn">
          Shop Collection →
        </Link>

      </div>
    </section>
  );
}

export default CTA;