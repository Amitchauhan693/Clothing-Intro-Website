import React from "react";
import { Link } from "react-router-dom";
import ProductViewer from "../Components/ProductViewer";

// Photos: public/products/<brand>/<kapda>/front.jpg, back.jpg, left.jpg, right.jpg
// Photo na ho to ProductViewer apna placeholder dikhata hai.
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

function Home() {
  return (
    <>

      {/* HERO SECTION */}

      <section className="hero-section">

        <video
          className="hero-video-bg"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/women-hero.mp4.mp4" type="video/mp4" />
        </video>

        <div className="hero-overlay"></div>

        <div className="container hero-content">

          <p className="gold-text">
            WELCOME TO RARE LUXE
          </p>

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

      <section className="section-padding text-center">

        <div className="container">

          <p className="gold-text">DISCOVER RARE LUXE</p>

          <h2 className="section-title">
            Luxury Beyond Fashion
          </h2>

          <p className="section-description">
            RARE LUXE brings together timeless designs, premium
            fashion and iconic brands to redefine your style.
          </p>

        </div>

      </section>


      {/* VINTAGE TRAIN SECTION */}

      <section className="train-section">

        <div className="train-overlay"></div>

        <div className="train-heading">

          <p className="gold-text">
            THE JOURNEY OF ELEGANCE
          </p>

          <h2>
            RARE LUXE
          </h2>

          <p>
            A JOURNEY THROUGH TIMELESS LUXURY
          </p>

        </div>

        <div className="train-track"></div>

        <video
          className="moving-train"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/train.mp4" type="video/mp4" />
        </video>

      </section>


      {/* FEATURED PIECES (product viewer) */}

      <section className="section-padding">

        <div className="container">

          <div className="text-center">
            <p className="gold-text">HANDPICKED FOR YOU</p>
            <h2 className="section-title">Featured Pieces</h2>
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


      {/* PROMOTION */}

      <section className="promo-section">

        <div className="container text-center">

          <p className="gold-text">
            THE NEW COLLECTION
          </p>

          <h2>UPGRADE YOUR STYLE</h2>

          <p>
            Discover fashion that speaks your identity.
          </p>

          <Link to="/products" className="gold-btn">
            SHOP NOW
          </Link>

        </div>

      </section>

    </>
  );
}

export default Home;