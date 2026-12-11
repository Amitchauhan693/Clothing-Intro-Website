import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ProductViewer from "../Components/ProductViewer";
import Reveal from "../Components/Reveal";
import { getProductById } from "../data/productsData";
import { readWishlist, writeWishlist } from "../utils/store";
import "./Wishlist.css";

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

  const savedProducts = useMemo(
    () =>
      wishlistIds.map((id) => {
        const found = getProductById(id);
        if (found) return found;
        // Legacy/unknown id (e.g. from the old broken featured cards):
        // keep the card renderable instead of dropping the user's save.
        return {
          id,
          brand: "RARE LUXE",
          category: String(id).replace(/-/g, " ").toUpperCase(),
          name: String(id).replace(/-/g, " ").toUpperCase(),
        };
      }),
    [wishlistIds]
  );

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
          <Reveal className="lv-wishlist-empty-card rl-glass">
            <span className="lv-wishlist-empty-icon" aria-hidden="true">♡</span>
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
          </Reveal>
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
            {savedProducts.map((product, i) => (
              <div className="col-lg-3 col-md-4 col-sm-6" key={product.id}>
                <Reveal delay={Math.min(i, 8) * 60}>
                  <ProductViewer product={product} />
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="lv-wishlist-breadcrumb">
        <nav
          className="container-fluid lv-wishlist-crumb-inner"
          aria-label="Breadcrumb"
        >
          <Link to="/" className="lv-crumb-brand">
            RARE LUXE
          </Link>
          <span className="lv-crumb-sep" aria-hidden="true">-</span>
          <span className="lv-crumb-current" aria-current="page">MyRL</span>
        </nav>
      </div>
    </section>
  );
}

export default Wishlist;
