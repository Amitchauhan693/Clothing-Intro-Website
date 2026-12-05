import React from "react";
import { Link } from "react-router-dom";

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
          <source src="/peaky-hero1.mp4.mp4" type="video/mp4" />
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


      {/* CATEGORIES */}

      <section className="section-padding category-section">

        <div className="container">

          <p className="gold-text text-center">
            OUR COLLECTIONS
          </p>

          <h2 className="section-title text-center">
            Shop By Category
          </h2>

          <div className="row g-4 mt-3">

            {[
              ["Jackets", "https://images.unsplash.com/photo-1551028719-00167b16eac5"],
              ["T-Shirts", "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"],
              ["Shirts", "https://images.unsplash.com/photo-1598033129183-c4f50c736f10"],
              ["Denim Jeans", "https://images.unsplash.com/photo-1542272604-787c3835535d"],
              ["Trousers", "https://images.unsplash.com/photo-1473966968600-fa801b869a1a"],
              ["Sweatshirts", "https://images.unsplash.com/photo-1556821840-3a63f95609a7"]

            ].map((item, index) => (

              <div className="col-md-4" key={index}>

                <Link to="/products" className="category-card">

                  <img src={item[1]} alt={item[0]} />

                  <div className="category-overlay">

                    <h3>{item[0]}</h3>

                    <span>EXPLORE NOW →</span>

                  </div>

                </Link>

              </div>

            ))}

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