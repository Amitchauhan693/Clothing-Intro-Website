import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

function Home() {
  return (
    <section className="hero-section">

      <video autoPlay muted loop playsInline className="hero-video">
        <source src="/videos/fashion-video.mp4" type="video/mp4" />
      </video>

      <div className="hero-overlay"></div>

      <div className="container hero-content">

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <span className="hero-label">NEW COLLECTION 2026</span>

          <h1>
            WEAR YOUR STYLE.<br />
            <span>DEFINE YOUR IDENTITY.</span>
          </h1>

          <p>
            Discover premium fashion designed for your lifestyle.
          </p>

          <Link to="/products" className="btn btn-light hero-btn">
            Explore Collection →
          </Link>
        </motion.div>

      </div>

    </section>
  );
}

export default Home;