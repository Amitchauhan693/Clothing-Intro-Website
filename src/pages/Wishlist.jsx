import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ProductViewer from "../Components/ProductViewer";
import "./Wishlist.css";

const WL_KEY = "rareluxe_wishlist";

const readWishlist = () => {
  try {
    return JSON.parse(localStorage.getItem(WL_KEY) || "[]");
  } catch {
    return [];
  }
};

const writeWishlist = (ids) => {
  try {
    localStorage.setItem(WL_KEY, JSON.stringify(ids));
    window.dispatchEvent(new Event("rareluxe-wishlist"));
  } catch {
    /* ignore */
  }
};

// Products.jsx ke same 8 categories
const BASE_PRICE = {
  Shirt: 2499,
  "T-Shirt": 1499,
  "Polo T-Shirt": 1799,
  Jacket: 3999,
  "Denim Jacket": 3499,
  Hoodie: 2999,
  Sweatshirt: 2799,
  "Denim Jeans": 2999,
};

const BRANDS = [
  ["U.S. POLO ASSN.", 1],
  ["RALPH LAUREN", 1.7],
  ["LOUIS PHILIPPE", 1.2],
  ["GUCCI", 3],
  ["ZARA", 1.1],
  ["TOMMY HILFIGER", 1.4],
];

const slugify = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Home.jsx ke extra featured items (taaki wahan se like karne par bhi sahi card dikhe)
const EXTRA_FEATURED = [
  {
    id: "ralph-lauren-sweater",
    brand: "RALPH LAUREN",
    category: "Sweater",
    name: "RALPH LAUREN Sweater",
    price: 4900,
    images: {
      front: "/products/ralph-lauren/sweater/front.jpg",
      back: "/products/ralph-lauren/sweater/back.jpg",
      left: "/products/ralph-lauren/sweater/left.jpg",
      right: "/products/ralph-lauren/sweater/right.jpg",
    },
  },
  {
    id: "louis-philippe-blazer",
    brand: "LOUIS PHILIPPE",
    category: "Blazer",
    name: "LOUIS PHILIPPE Blazer",
    price: 7200,
    images: {
      front: "/products/louis-philippe/blazer/front.jpg",
      back: "/products/louis-philippe/blazer/back.jpg",
      left: "/products/louis-philippe/blazer/left.jpg",
      right: "/products/louis-philippe/blazer/right.jpg",
    },
  },
];

const ALL_PRODUCTS = [
  ...BRANDS.flatMap(([brand, factor]) =>
    Object.keys(BASE_PRICE).map((category) => {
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
  ),
  ...EXTRA_FEATURED,
];

function Wishlist() {
  const [wishlistIds, setWishlistIds] = useState(readWishlist);

  useEffect(() => {
    const sync = () => setWishlistIds(readWishlist());
    window.addEventListener("rareluxe-wishlist", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("rareluxe-wishlist", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const savedProducts = useMemo(() => {
    return wishlistIds.map((id) => {
      const found = ALL_PRODUCTS.find((p) => p.id === id);
      if (found) return found;
      return {
        id,
        brand: "RARE LUXE",
        category: String(id).replace(/-/g, " ").toUpperCase(),
        name: String(id).replace(/-/g, " ").toUpperCase(),
      };
    });
  }, [wishlistIds]);

  const openLoginDrawer = () => {
    window.dispatchEvent(new Event("rareluxe-open-login"));
  };

  const clearWishlist = () => {
    writeWishlist([]);
    setWishlistIds([]);
  };

  return (
    <section className="lv-wishlist-page">
      {savedProducts.length === 0 ? (
        <div className="lv-wishlist-empty">
          <h1>Your wishlist is empty!</h1>
          <p className="lv-wishlist-sub">
            Add your favorite items and share them.
            <br />
            <Link to="/products" className="lv-wishlist-inspiration">
              Need inspiration?
            </Link>
          </p>

          <button
            type="button"
            className="lv-wishlist-signin-btn"
            onClick={openLoginDrawer}
          >
            Sign In
          </button>
        </div>
      ) : (
        <div className="container lv-wishlist-filled">
          <div className="lv-wishlist-topbar">
            <div>
              <h1>My Wishlist ({savedProducts.length})</h1>
              <p>Your saved luxury pieces</p>
            </div>
            <div className="lv-wishlist-actions">
              <Link to="/products" className="lv-wishlist-explore-btn">
                Explore More
              </Link>
              <button
                type="button"
                className="lv-wishlist-clear-btn"
                onClick={clearWishlist}
              >
                Clear All
              </button>
            </div>
          </div>

          <div className="row g-4">
            {savedProducts.map((product) => (
              <div className="col-lg-3 col-md-4 col-sm-6" key={product.id}>
                <ProductViewer product={product} />
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="lv-wishlist-breadcrumb">
        <div className="container-fluid lv-wishlist-crumb-inner">
          <Link to="/" className="lv-crumb-brand">
            RARE LUXE
          </Link>
          <span className="lv-crumb-sep">-</span>
          <span className="lv-crumb-current">MyRL</span>
        </div>
      </div>
    </section>
  );
}

export default Wishlist;