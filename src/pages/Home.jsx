import React from "react";
import { Link } from "react-router-dom";
import ProductViewer from "../Components/ProductViewer";
import "./Home.css";

// Product images
const makeImages = (brand, item) => {
  const base = `/products/${brand}/${item}`;

  return {
    front: `${base}/front.jpg`,
    back: `${base}/back.jpg`,
    left: `${base}/left.jpg`,
    right: `${base}/right.jpg`,
  };
};

const FEATURED = [
  {
    id: "gucci-jacket",
    brand: "GUCCI",
    category: "Jacket",
    name: "GUCCI Jacket",
    price: 11900,
    images: makeImages("gucci", "jacket"),
  },
  {
    id: "ralph-lauren-sweater",
    brand: "RALPH LAUREN",
    category: "Sweater",
    name: "RALPH LAUREN Sweater",
    price: 4900,
    images: makeImages("ralph-lauren", "sweater"),
  },
  {
    id: "louis-philippe-blazer",
    brand: "LOUIS PHILIPPE",
    category: "Blazer",
    name: "LOUIS PHILIPPE Blazer",
    price: 7200,
    images: makeImages("louis-philippe", "blazer"),
  },
  {
    id: "zara-denim-jacket",
    brand: "ZARA",
    category: "Denim Jacket",
    name: "ZARA Denim Jacket",
    price: 3800,
    images: makeImages("zara", "denim-jacket"),
  },
];

const JOURNEY_IMAGES = [
  {
    src: "/images/luxury-train-entrance.jpg",
    alt: "A model standing at the entrance of a vintage luxury train",
    title: "THE GRAND ARRIVAL",
    subtitle: "An entrance made for timeless style",
  },
  {
    src: "/images/luxury-train-journey.jpg",
    alt: "Fashion editorial inside a luxurious vintage train",
    title: "THE JOURNEY",
    subtitle: "Elegance in every moment",
  },
  {
    src: "/images/luxury-train-interior.jpg",
    alt: "Elegant blue evening dress inside a luxury train carriage",
    title: "THE EXPERIENCE",
    subtitle: "A world beyond the ordinary",
  },
];

function Home() {
  return (
    <>
      {/* HERO SECTION - stays at the top of the homepage */}
      <section className="hero-section">
        <video className="hero-video-bg" autoPlay loop muted playsInline>
          <source src="/women-hero.mp4.mp4" type="video/mp4" />
        </video>

        <div className="hero-overlay"></div>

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
        <div className="container">
          <p className="gold-text">DISCOVER RARE LUXE</p>

          <h2 className="section-title">Luxury Beyond Fashion</h2>

          <p className="section-description">
            RARE LUXE brings together timeless designs, premium fashion
            and iconic brands to redefine your style.
          </p>
        </div>
      </section>

      {/* THREE EDITORIAL PHOTOS - placed where the old train section was */}
      <section className="journey-section">
        <div className="container">
          <div className="journey-heading text-center">
            <p className="gold-text">THE JOURNEY OF ELEGANCE</p>
            <h2>RARE LUXE</h2>
            <p className="journey-tagline">
              A JOURNEY THROUGH TIMELESS LUXURY
            </p>
            <span className="journey-divider"></span>
          </div>

          <div className="journey-gallery">
            {JOURNEY_IMAGES.map((photo, index) => (
              <article className={`journey-card journey-card-${index + 1}`} key={photo.src}>
                <img src={photo.src} alt={photo.alt} loading="lazy" />
                <div className="journey-card-shade"></div>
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
          <div className="text-center featured-heading">
            <p className="gold-text">HANDPICKED FOR YOU</p>
            <h2 className="section-title">Featured Pieces</h2>
            <p className="section-description">
              Discover exceptional pieces selected from iconic fashion collections.
            </p>
          </div>

          <div className="row g-4 mt-3">
            {FEATURED.map((product) => (
              <div className="col-lg-3 col-md-6 col-sm-6" key={product.id}>
                <ProductViewer product={product} />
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
    </>
  );
}

export default Home;
