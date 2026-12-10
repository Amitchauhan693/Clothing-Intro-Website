import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductViewer from "../Components/ProductViewer";

/* ---------------- DATA (8 Categories per Brand) ---------------- */

const BASE_PRICE = {
  "Shirt": 2499,
  "T-Shirt": 1499,
  "Polo T-Shirt": 1799,
  "Jacket": 3999,
  "Denim Jacket": 3499,
  "Hoodie": 2999,
  "Sweatshirt": 2799,
  "Denim Jeans": 2999,
};

// brand, price multiplier
const BRANDS = [
  ["U.S. POLO ASSN.", 1],
  ["RALPH LAUREN", 1.7],
  ["LOUIS PHILIPPE", 1.2],
  ["GUCCI", 3],
  ["ZARA", 1.1],
  ["TOMMY HILFIGER", 1.4],
];

const CATEGORIES = Object.keys(BASE_PRICE);

const slugify = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Photos: public/products/<brand>/<kapda>/front.jpg, back.jpg, left.jpg, right.jpg
const PRODUCTS = BRANDS.flatMap(([brand, factor]) =>
  CATEGORIES.map((category) => {
    const base = `/products/${slugify(brand)}/${slugify(category)}`;
    return {
      id: `${slugify(brand)}-${slugify(category)}`,
      brand,
      category,
      name: `${brand} ${category}`,
      price: Math.round((BASE_PRICE[category] * factor) / 100) * 100,
      images: {
        front: `${base}/front.jpg`,
        back: `${base}/back.jpg`,
        left: `${base}/left.jpg`,
        right: `${base}/right.jpg`,
      },
    };
  })
);

/* ---------------- PAGE: PRODUCT ---------------- */

function Products() {
  const [searchParams] = useSearchParams();
  const urlQuery = searchParams.get("q") || "";

  const [brand, setBrand] = useState("All");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState(urlQuery);

  // Header Search se aane par automatic filter apply hoga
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
        (!q || p.name.toLowerCase().includes(q))
    );
  }, [brand, category, search]);

  return (
    <section
      className="section-padding products-bg"
      style={{
        backgroundImage: `linear-gradient(rgba(15, 10, 8, 0.25), rgba(15, 10, 8, 0.35)), url("${process.env.PUBLIC_URL}/rl-bg.png")`,
      }}
    >
      <div className="container">

        <div className="text-center">
          <p className="gold-text">SWIPE TO EXPLORE</p>
          <h1 className="section-title">PRODUCT</h1>
        </div>

        <input
          type="search"
          className="form-control search-box"
          placeholder="Search products or brands..."
          aria-label="Search products or brands"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="filter-buttons">
          {["All", ...BRANDS.map((b) => b[0])].map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => setBrand(item)}
              className={brand === item ? "active-filter" : ""}
            >
              {item === "All" ? "All Brands" : item}
            </button>
          ))}
        </div>

        <div className="filter-buttons">
          {["All", ...CATEGORIES].map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => setCategory(item)}
              className={category === item ? "active-filter" : ""}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Har kapda ProductViewer card me */}
        <div className="row g-4 mt-3">
          {filtered.map((product) => (
            <div className="col-lg-3 col-md-4 col-sm-6" key={product.id}>
              <ProductViewer product={product} />
            </div>
          ))}

          {filtered.length === 0 && (
            <p className="text-center mt-5">No products found.</p>
          )}
        </div>

      </div>
    </section>
  );
}

export default Products;