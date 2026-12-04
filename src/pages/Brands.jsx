import React, { useState } from "react";
import { Link } from "react-router-dom";
import { brands, CATEGORIES } from "../data/brandsData";
import ProductViewer from "../Components/ProductViewer";
import "./Brands.css";

function Brands() {
  const [activeBrand, setActiveBrand] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const openBrand = (brand) => {
    setActiveBrand(brand);
    setActiveCategory("All");
    window.scrollTo({ top: 0 });
  };

  // ---------- Brand ke andar ka page ----------
  if (activeBrand) {
    const visible =
      activeCategory === "All"
        ? activeBrand.products
        : activeBrand.products.filter((p) => p.category === activeCategory);

    return (
      <section className="section-padding brands-page">
        <div className="container">
          <button type="button" className="brand-back" onClick={() => setActiveBrand(null)}>
            ← back
          </button>

          <div className="text-center">
            <p className="gold-text">COLLECTION</p>
            <h1 className="section-title">{activeBrand.name}</h1>
            <p className="section-description">
              Photo ko swipe karo ya Front, Back, Right, Left button dabao.
            </p>
          </div>

          <div className="category-filter">
            {["All", ...CATEGORIES].map((c) => (
              <button
                type="button"
                key={c}
                className={c === activeCategory ? "chip active" : "chip"}
                onClick={() => setActiveCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="row g-4 mt-2">
            {visible.map((product) => (
              <div className="col-lg-3 col-md-4 col-sm-6" key={product.id}>
                <div className="product-card">
                  <ProductViewer product={product} />
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <Link to="/contact" className="gold-btn product-btn">ENQUIRE</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ---------- Saare brands ----------
  return (
    <section className="section-padding brands-page">
      <div className="container text-center">
        <p className="gold-text">ICONIC FASHION HOUSES</p>
        <h1 className="section-title">OUR BRANDS</h1>
        <p className="section-description">
          Explore a selection of globally recognised fashion labels.
        </p>

        <div className="row g-4 mt-4">
          {brands.map((brand) => (
            <div className="col-md-4" key={brand.slug}>
              <button type="button" className="brand-card brand-card-btn" onClick={() => openBrand(brand)}>
                <h3>{brand.name}</h3>
                <p>{brand.products.length} styles</p>
                <span>DISCOVER COLLECTION →</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Brands;