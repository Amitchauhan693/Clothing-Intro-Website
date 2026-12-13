import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductViewer from "../Components/ProductViewer";
import Reveal from "../Components/Reveal";
import CTA from "../Sections/CTA";
import { FEATURED_PRODUCTS } from "../data/productsData";
import "./Home.css";

const JOURNEY_IMAGES = [
  {
    src: "/images/luxury-train-entrance.jpg",
    alt: "Model at the entrance of a vintage luxury train",
    width: 750,
    height: 527,
    title: "THE GRAND ARRIVAL",
    subtitle: "An entrance made for timeless style",
  },
  {
    src: "/images/luxury-train-journey.jpg",
    alt: "Fashion editorial inside a luxurious vintage train carriage",
    width: 722,
    height: 541,
    title: "THE JOURNEY",
    subtitle: "Elegance in every moment",
  },
  {
    src: "/images/luxury-train-interior.jpg",
    alt: "Evening dress inside a luxury train carriage",
    width: 706,
    height: 867,
    title: "THE EXPERIENCE",
    subtitle: "A world beyond the ordinary",
  },
];

function Home() {
  // Respect prefers-reduced-motion: never autoplay the hero video for
  // users who asked the OS/browser to minimize movement. The poster
  // (a local editorial still) shows instead of a blank/black frame.
  const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const [reduceMotion, setReduceMotion] = useState(prefersReducedMotion);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return undefined;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setReduceMotion(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero-section" data-rl-hero>
        <video
          className="hero-video-bg"
          autoPlay={!reduceMotion}
          loop
          muted
          playsInline
          preload={reduceMotion ? "none" : "auto"}
          poster="/images/luxury-train-entrance.jpg"
          aria-hidden="true"
          tabIndex={-1}
        >
          {/* Re-encoded: 4K/99 MB original -> 1080p/5.6 MB, faststart */}
          <source src="/women-hero.mp4" type="video/mp4" />
        </video>

        <div className="hero-overlay" aria-hidden="true"></div>

        <div className="container hero-content">
          <p className="gold-text">WELCOME TO RARE LUXE</p>

          <h1>
            STYLE IS <span>TIMELESS.</span>
            <br />
            LUXURY IS FOREVER.
          </h1>

          <p className="hero-description">
            Discover premium fashion collections from the world's
            most iconic fashion brands.
          </p>

          <Link to="/products" className="gold-btn">
            EXPLORE COLLECTION
          </Link>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="luxury-intro section-padding text-center">
        <Reveal className="container">
          <p className="gold-text">DISCOVER RARE LUXE</p>

          <h2 className="section-title">Luxury Beyond Fashion</h2>

          <p className="section-description">
            RARE LUXE brings together timeless designs, premium fashion
            and iconic brands to redefine your style.
          </p>
        </Reveal>
      </section>

      {/* THREE EDITORIAL PHOTOS */}
      <section className="journey-section">
        <div className="container">
          <Reveal className="journey-heading text-center">
            <p className="gold-text">THE JOURNEY OF ELEGANCE</p>
            <h2>RARE LUXE</h2>
            <p className="journey-tagline">
              A JOURNEY THROUGH TIMELESS LUXURY
            </p>
            <span className="journey-divider"></span>
          </Reveal>

          <div className="journey-gallery">
            {JOURNEY_IMAGES.map((photo, index) => (
              <article className={`journey-card journey-card-${index + 1}`} key={photo.src}>
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                />
                <div className="journey-card-shade" aria-hidden="true"></div>
                <div className="journey-card-caption">
                  <span>{photo.title}</span>
                  <p>{photo.subtitle}</p>
                </div>
              </article>
            ))}
          </div>

          <p className="journey-footer">
            RARE LUXE <span>—</span> BEYOND THE ORDINARY
          </p>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="featured-section section-padding">
        <div className="container">
          <Reveal className="text-center featured-heading">
            <p className="gold-text">HANDPICKED FOR YOU</p>
            <h2 className="section-title">Featured Pieces</h2>
            <p className="section-description">
              Discover exceptional pieces selected from iconic fashion collections.
            </p>
          </Reveal>

          <div className="row g-4 mt-3">
            {FEATURED_PRODUCTS.map((product, i) => (
              <div className="col-lg-3 col-md-6 col-sm-6" key={product.id}>
                <Reveal delay={i * 90}>
                  <ProductViewer product={product} />
                </Reveal>
              </div>
            ))}
          </div>

          <div className="text-center mt-5">
            <Link to="/products" className="gold-btn">
              VIEW ALL PRODUCTS
            </Link>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}

export default Home;
