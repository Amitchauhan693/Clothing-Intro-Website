import React, { useMemo, useRef, useState } from "react";
import { FaHeart } from "react-icons/fa";
import "./Brands.css"; // swipe viewer (.pv-*) ka styling isi file me hai

/* ---------------- DATA ---------------- */

const VIEWS = [
  { key: "front", label: "Front" },
  { key: "back", label: "Back" },
  { key: "right", label: "Right" },
  { key: "left", label: "Left" },
];

const BRANDS = [
  "U.S. POLO ASSN.",
  "RALPH LAUREN",
  "LOUIS PHILIPPE",
  "GUCCI",
  "ZARA",
  "TOMMY HILFIGER",
];

// kapda -> sample price (apne hisab se badal lena)
const CATEGORY_PRICES = {
  "Shirts": 2499,
  "T-Shirts": 1499,
  "Polo T-Shirts": 1799,
  "Jackets": 3999,
  "Denim Jackets": 3499,
  "Sweatshirts": 2799,
  "Hoodies": 2999,
  "Denim Jeans": 2999,
  "Trousers": 2599,
  "Blazers": 5999,
  "Sweaters": 2899,
  "Shorts": 1699,
};

// brand ke hisab se price ka multiplier (sample)
const BRAND_FACTOR = {
  "U.S. POLO ASSN.": 1,
  "ZARA": 1.1,
  "LOUIS PHILIPPE": 1.2,
  "TOMMY HILFIGER": 1.4,
  "RALPH LAUREN": 1.7,
  "GUCCI": 3,
};

const CATEGORIES = ["All", ...Object.keys(CATEGORY_PRICES)];

const slugify = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Har brand ke andar sirf uske apne kapde
const PRODUCTS = BRANDS.flatMap((brand) =>
  Object.keys(CATEGORY_PRICES).map((category) => {
    const b = slugify(brand);
    const c = slugify(category);
    return {
      id: `${b}-${c}`,
      name: `${brand} ${category.replace(/s$/, "")}`,
      brand,
      category,
      price: Math.round((CATEGORY_PRICES[category] * BRAND_FACTOR[brand]) / 100) * 100,
      // photos: public/products/<brand>/<kapda>/front.jpg, back.jpg, right.jpg, left.jpg
      images: VIEWS.reduce((acc, v) => {
        acc[v.key] = `/products/${b}/${c}/${v.key}.jpg`;
        return acc;
      }, {}),
    };
  })
);

/* ---------------- SWIPE VIEWER ---------------- */

const placeholder = (name, view) =>
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="750" viewBox="0 0 600 750">
      <rect width="600" height="750" fill="#1a1a1a"/>
      <rect x="20" y="20" width="560" height="710" fill="none" stroke="#c9a24b" stroke-width="2"/>
      <text x="300" y="360" fill="#c9a24b" font-family="Georgia,serif" font-size="30" text-anchor="middle">${view.toUpperCase()} VIEW</text>
      <text x="300" y="405" fill="#bbb" font-family="Arial,sans-serif" font-size="20" text-anchor="middle">${name.replace(/&/g, "&amp;")}</text>
      <text x="300" y="450" fill="#777" font-family="Arial,sans-serif" font-size="15" text-anchor="middle">photo yahan add karo</text>
    </svg>`
  );

function ProductViewer({ product }) {
  const [index, setIndex] = useState(0);
  const startX = useRef(null);
  const total = VIEWS.length;
  const current = VIEWS[index];

  const go = (step) => setIndex((i) => (i + step + total) % total);

  const onPointerUp = (e) => {
    if (startX.current === null) return;
    const diff = e.clientX - startX.current;
    startX.current = null;
    if (diff < -40) go(1); // left swipe -> next
    if (diff > 40) go(-1); // right swipe -> previous
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  };

  return (
    <div className="pv">
      <div
        className="pv-stage"
        tabIndex={0}
        role="group"
        aria-label={`${product.name}, ${current.label} view`}
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (startX.current = null)}
        onKeyDown={onKeyDown}
      >
        <img
          key={current.key}
          src={product.images[current.key]}
          alt={`${product.name} - ${current.label}`}
          draggable={false}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = placeholder(product.name, current.label);
          }}
        />
        <button type="button" className="pv-arrow pv-prev" onClick={() => go(-1)} aria-label="Previous view">‹</button>
        <button type="button" className="pv-arrow pv-next" onClick={() => go(1)} aria-label="Next view">›</button>
        <span className="pv-label">{current.label}</span>
      </div>

      <div className="pv-tabs">
        {VIEWS.map((v, i) => (
          <button
            type="button"
            key={v.key}
            className={i === index ? "pv-tab active" : "pv-tab"}
            onClick={() => setIndex(i)}
          >
            {v.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------- PRODUCTS PAGE ---------------- */

function Products() {
  const [category, setCategory] = useState("All");
  const [brand, setBrand] = useState("All");
  const [search, setSearch] = useState("");
  const [wishlist, setWishlist] = useState([]);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const filteredProducts = useMemo(
    () =>
      PRODUCTS.filter(
        (p) =>
          (category === "All" || p.category === category) &&
          (brand === "All" || p.brand === brand) &&
          `${p.name} ${p.brand}`.toLowerCase().includes(search.toLowerCase())
      ),
    [category, brand, search]
  );

  return (
    <section className="section-padding brands-page">
      <div className="container">
        <div className="text-center">
          <p className="gold-text">CURATED FOR YOU</p>
          <h1 className="section-title">OUR COLLECTION</h1>
          <p className="section-description">
            Photo ko swipe karo ya Front, Back, Right, Left button dabao.
          </p>
        </div>

        <input
          type="text"
          className="form-control search-box"
          placeholder="Search products or brands..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Brand filter */}
        <div className="filter-buttons">
          {["All", ...BRANDS].map((item) => (
            <button
              key={item}
              onClick={() => setBrand(item)}
              className={brand === item ? "active-filter" : ""}
            >
              {item === "All" ? "All Brands" : item}
            </button>
          ))}
        </div>

        {/* Kapde ka filter */}
        <div className="filter-buttons">
          {CATEGORIES.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={category === item ? "active-filter" : ""}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="row g-4 mt-3">
          {filteredProducts.map((product) => (
            <div className="col-lg-3 col-md-4 col-sm-6" key={product.id}>
              <div className="product-card">
                <div style={{ position: "relative" }}>
                  <ProductViewer product={product} />

                  <button
                    type="button"
                    className="wishlist-btn"
                    aria-label="Wishlist"
                    onClick={() => toggleWishlist(product.id)}
                    style={{
                      position: "absolute",
                      top: 10,
                      right: 10,
                      zIndex: 3,
                      background: "rgba(0,0,0,0.55)",
                      border: 0,
                      borderRadius: "50%",
                      width: 34,
                      height: 34,
                      display: "grid",
                      placeItems: "center",
                      cursor: "pointer",
                    }}
                  >
                    <FaHeart color={wishlist.includes(product.id) ? "#d4af37" : "white"} />
                  </button>
                </div>

                <div className="product-info">
                  <p className="gold-text">{product.brand}</p>
                  <h5>{product.name}</h5>
                  <h5 className="gold-heading">
                    ₹{product.price.toLocaleString("en-IN")}
                  </h5>
                </div>
              </div>
            </div>
          ))}

          {filteredProducts.length === 0 && (
            <p className="text-center mt-5">No products found.</p>
          )}
        </div>

        <p className="text-center gold-text mt-5">
          YOUR WISHLIST: {wishlist.length} ITEMS
        </p>
      </div>
    </section>
  );
}

export default Products;