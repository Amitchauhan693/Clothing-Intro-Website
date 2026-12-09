
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { brands } from "../data/brandsData";
import ProductViewer from "../Components/ProductViewer";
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

    // Categories to hide from ALL brands
    const hiddenCategories = [
      "Trousers",
      "Blazer",
      "Sweater",
      "Shorts"
    ];

    // Show only 8 products in every brand
    const brandProducts = activeBrand.products.filter(
      (product) => !hiddenCategories.includes(product.category)
    );

    // Show only available categories
    const availableCategories = [
      ...new Set(brandProducts.map((product) => product.category))
    ];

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

          <button className="brand-back" onClick={closeBrand}>
            ← BACK TO BRANDS
          </button>

          <div className="text-center collection-heading">
            <p className="gold-text">EXCLUSIVE COLLECTION</p>
            <h1>{activeBrand.name}</h1>
            <p>Discover the latest fashion collection.</p>
          </div>

          {/* CATEGORY FILTER */}
          <div className="category-filter">
            {["All", ...availableCategories].map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category ? "chip active" : "chip"
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* PRODUCT CARDS */}
          <div className="row g-4">
            {visible.map((product) => (
              <div
                className="col-lg-3 col-md-4 col-sm-6"
                key={product.id}
              >
                <div className="product-card">

                  <ProductViewer product={product} />

                  <div className="product-info">
                    <h3>{product.name}</h3>

                    <Link to="/contact" className="gold-btn">
                      ENQUIRE →
                    </Link>
                  </div>

                </div>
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
              className="brand-image-card"
              key={brand.slug}
              onClick={() => openBrand(brand)}
              aria-label={`Explore ${brand.name}`}
            >

              <img
                src={brand.image}
                alt={brand.name}
              />

              <div className="brand-glass">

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
        <div className="brands-bottom-glass">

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