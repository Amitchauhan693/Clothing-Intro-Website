import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductViewer from "../Components/ProductViewer";
import Reveal from "../Components/Reveal";
import { PRODUCTS, BRAND_NAMES, CATEGORIES } from "../data/productsData";

function Products() {
  const [searchParams] = useSearchParams();
  const urlQuery = searchParams.get("q") || "";

  const [brand, setBrand] = useState("All");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState(urlQuery);

  // Header search lands here with ?q= — apply it and reset brand/category.
  useEffect(() => {
    setSearch(urlQuery);
    if (urlQuery) {
      setBrand("All");
      setCategory("All");
    }
  }, [urlQuery]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        (brand === "All" || p.brand === brand) &&
        (category === "All" || p.category === category) &&
        (!q ||
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q))
    );
  }, [brand, category, search]);

  const clearFilters = () => {
    setBrand("All");
    setCategory("All");
    setSearch("");
  };

  return (
    <section
      className="section-padding products-bg"
      style={{
        backgroundImage: `linear-gradient(rgba(15, 10, 8, 0.25), rgba(15, 10, 8, 0.35)), url("${process.env.PUBLIC_URL}/rl-bg.jpg")`,
      }}
    >
      <div className="container">
        <Reveal className="text-center">
          <p className="gold-text">SWIPE TO EXPLORE</p>
          <h1 className="section-title">Luxury Products</h1>
        </Reveal>

        <input
          type="search"
          className="form-control search-box"
          placeholder="Search products or brands..."
          aria-label="Search products or brands"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div
          className="filter-buttons"
          role="group"
          aria-label="Filter by brand"
        >
          {["All", ...BRAND_NAMES].map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => setBrand(item)}
              aria-pressed={brand === item}
              className={brand === item ? "active-filter" : ""}
            >
              {item === "All" ? "All Brands" : item}
            </button>
          ))}
        </div>

        <div
          className="filter-buttons"
          role="group"
          aria-label="Filter by category"
        >
          {["All", ...CATEGORIES].map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={category === item ? "active-filter" : ""}
            >
              {item}
            </button>
          ))}
        </div>

        <p className="products-count" role="status" aria-live="polite">
          {filtered.length} piece{filtered.length === 1 ? "" : "s"}
          {brand !== "All" ? ` · ${brand}` : ""}
          {category !== "All" ? ` · ${category}` : ""}
          {search.trim() ? ` · “${search.trim()}”` : ""}
        </p>

        <div className="row g-4 mt-3">
          {filtered.map((product, i) => (
            <div className="col-lg-3 col-md-4 col-sm-6" key={product.id}>
              <Reveal delay={Math.min(i, 8) * 60}>
                <ProductViewer product={product} />
              </Reveal>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="products-empty rl-glass" role="status">
            <h2>No pieces match your search</h2>
            <p>Try a brand name like Gucci or Zara, or a category like Jacket.</p>
            <button type="button" className="gold-btn" onClick={clearFilters}>
              CLEAR FILTERS
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default Products;
