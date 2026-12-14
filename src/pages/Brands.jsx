
import React, { useState } from "react";
import { brands } from "../data/brandsData";
import ProductViewer from "../Components/ProductViewer";
import Reveal from "../Components/Reveal";
import "./Brands.css";

function Brands() {
  const [activeBrand, setActiveBrand] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const openBrand = (brand) => {
    setActiveBrand(brand);
    setActiveCategory("All");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeBrand = () => {
    setActiveBrand(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // BRAND COLLECTION
  if (activeBrand) {

    // Products come from the central catalog (brandsData.js derives them
    // from productsData.js): 8 categories per brand, except RARE LUXE,
    // which has photos for 3 categories only.
    const brandProducts = activeBrand.products;

    // Show only available categories
    const availableCategories = brandProducts.map((product) => product.category);

    // Category filter
    const visible =
      activeCategory === "All"
        ? brandProducts
        : brandProducts.filter(
            (product) => product.category === activeCategory
          );

    return (
      <section className="brands-page collection-page">
        <div className="container">

          <button type="button" className="brand-back" onClick={closeBrand}>
            ← BACK TO BRANDS
          </button>

          <div className="text-center collection-heading">
            <p className="gold-text">EXCLUSIVE COLLECTION</p>
            <h1>{activeBrand.name}</h1>
            <p>Discover the latest fashion collection.</p>
          </div>

          {/* CATEGORY FILTER */}
          <div
            className="category-filter"
            role="group"
            aria-label="Filter by category"
          >
            {["All", ...availableCategories].map((category) => (
              <button
                type="button"
                key={category}
                aria-pressed={activeCategory === category}
                className={
                  activeCategory === category ? "chip active" : "chip"
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* PRODUCT CARDS — ProductViewer already renders name, price,
              Add to Cart and Enquire, so no duplicate info block here. */}
          <div className="row g-4">
            {visible.map((product, i) => (
              <div
                className="col-lg-3 col-md-4 col-sm-6"
                key={product.id}
              >
                <Reveal delay={Math.min(i, 8) * 60} className="product-card">
                  <ProductViewer product={product} />
                </Reveal>
              </div>
            ))}
          </div>

        </div>
      </section>
    );
  }

  // MAIN BRANDS PAGE
  return (
    <section className="brands-page">

      {/* LUXURY CAR BACKGROUND */}
      <div className="brands-bg"></div>
      <div className="brands-overlay"></div>

      <div className="container brands-container">

        {/* HEADING */}
        <div className="brands-heading">

          <div className="heading-overline">
            <span></span>
            ICONIC FASHION HOUSES
            <span></span>
          </div>

          <h1>
            OUR <span>BRANDS</span>
          </h1>

          <p>
            Discover the world of timeless luxury fashion.
          </p>

        </div>

        {/* BRAND PHOTOS */}
        <div className="brands-gallery">

          {brands.map((brand, index) => (

            <button
              type="button"
              className="brand-image-card brand-enter"
              key={brand.slug}
              style={{ animationDelay: `${index * 90}ms` }}
              onClick={() => openBrand(brand)}
              aria-label={`Explore ${brand.name}`}
            >

              <img
                src={brand.image}
                alt={`${brand.name} collection`}
                width="1400"
                height="875"
                loading="lazy"
                decoding="async"
              />

              <div className="brand-glass" aria-hidden="true">

                <span className="brand-index">
                  0{index + 1}
                </span>

                <span className="brand-arrow">
                  ↗
                </span>

              </div>

            </button>

          ))}

        </div>

        {/* BOTTOM GLASS BAR */}
        <div className="brands-bottom-glass glass-panel">

          <div className="bottom-label">
            <span>✧</span>
            PREMIUM COLLECTION
          </div>

          <div className="bottom-label">
            <span>◇</span>
            TIMELESS STYLE
          </div>

          <div className="bottom-label">
            <span>♛</span>
            RARE LUXE
          </div>

        </div>

      </div>
    </section>
  );
}

export default Brands; 