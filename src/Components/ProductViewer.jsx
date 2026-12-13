import React, { memo, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { readWishlist, writeWishlist, readCart, writeCart, toggleId } from "../utils/store";
import { VIEWS as ANGLE_VIEWS } from "../data/productsData";
import "./ProductViewer.css";

// Catalog pieces carry a default size/colour, so they get a variant key;
// legacy/unknown pieces without variants keep the plain product id.
const variantKeyFor = (product, itemId, size, color) =>
  product.sizes || product.colors ? `${itemId}|${size}|${color}` : itemId;

const placeholder = (name, angle) =>
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="750" viewBox="0 0 600 750">
      <rect width="600" height="750" fill="#f3f0ea"/>
      <rect x="24" y="24" width="552" height="702" fill="none" stroke="#d9d2c5" stroke-width="1.5"/>
      <text x="300" y="352" fill="#6f6a62" font-family="Arial,sans-serif" font-size="13" letter-spacing="5" text-anchor="middle">${angle.toUpperCase()} VIEW</text>
      <text x="300" y="392" fill="#111" font-family="Arial,sans-serif" font-size="20" text-anchor="middle">${(name || "Luxury Piece").replace(/&/g, "&amp;")}</text>
    </svg>`
  );

function ProductViewerInner({ product = {} }) {
  const [index, setIndex] = useState(0);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const startX = useRef(null);
  const feedbackTimer = useRef(null);
  const total = ANGLE_VIEWS.length;

  const productName = product.name || product.title || "Couture Item";
  const itemId = product.id || productName;
  const [liked, setLiked] = useState(() => readWishlist().includes(itemId));

  // Reset to the front view whenever a different product is shown
  // (e.g. wishlist removal swaps cards in the same grid slot).
  useEffect(() => {
    setIndex(0);
  }, [itemId]);

  useEffect(() => () => clearTimeout(feedbackTimer.current), []);

  useEffect(() => {
    const syncLike = () => setLiked(readWishlist().includes(itemId));
    syncLike();
    window.addEventListener("rareluxe-wishlist", syncLike);
    window.addEventListener("storage", syncLike);
    return () => {
      window.removeEventListener("rareluxe-wishlist", syncLike);
      window.removeEventListener("storage", syncLike);
    };
  }, [itemId]);

  const toggleLike = (e) => {
    e.stopPropagation();
    const next = toggleId(readWishlist(), itemId);
    writeWishlist(next);
    setLiked(next.includes(itemId));
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    const cart = readCart();
    // Default variant from the card; the details page can add other
    // size/colour combinations as separate bag lines. Legacy bag items
    // (saved before variants existed) have no variantKey and still match
    // by id via the `(item.variantKey || item.id)` fallback.
    const size = product.sizes?.[0] || "";
    const color = product.colors?.[0] || "";
    const variantKey = variantKeyFor(product, itemId, size, color);
    const existing = cart.find(
      (item) => (item.variantKey || item.id) === variantKey
    );
    let nextCart;

    if (existing) {
      nextCart = cart.map((item) =>
        (item.variantKey || item.id) === variantKey
          ? { ...item, qty: (item.qty || 1) + 1 }
          : item
      );
    } else {
      nextCart = [
        ...cart,
        {
          id: itemId,
          variantKey,
          brand: product.brand || "RARE LUXE",
          category: product.category || productName,
          name: productName,
          price: typeof product.price === "number" ? product.price : 2999,
          image: product.images?.front || product.image || "",
          size,
          color,
          qty: 1,
        },
      ];
    }

    writeCart(nextCart);
    setAddedFeedback(true);
    clearTimeout(feedbackTimer.current);
    feedbackTimer.current = setTimeout(() => setAddedFeedback(false), 1200);
  };

  const go = (step) => setIndex((prev) => (prev + step + total) % total);

  const onPointerDown = (e) => {
    startX.current = e.clientX;
  };
  const onPointerUp = (e) => {
    if (startX.current === null) return;
    const diff = e.clientX - startX.current;
    startX.current = null;
    if (diff < -40) go(1);
    if (diff > 40) go(-1);
  };
  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
  };

  const current = ANGLE_VIEWS[index];
  const imageSrc = product.images?.[current.key] || (index === 0 ? product.image : "") || "";

  return (
    <article className="luxe-viewer-card">
      <div
        className="luxe-viewer-stage"
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label={`${productName} - ${current.label} view`}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          startX.current = null;
        }}
        onKeyDown={onKeyDown}
      >
        <img
          key={current.key}
          src={imageSrc || placeholder(productName, current.label)}
          alt={`${productName} - ${current.label} view`}
          width="800"
          height="1000"
          loading="lazy"
          decoding="async"
          draggable={false}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = placeholder(productName, current.label);
          }}
        />
        <div className="luxe-viewer-gradient" />

        {/* Wishlist: upar right side */}
        <button
          type="button"
          className={`luxe-wishlist-top-right ${liked ? "active" : ""}`}
          aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={liked}
          onPointerDown={(e) => e.stopPropagation()}
          onPointerUp={(e) => e.stopPropagation()}
          onClick={toggleLike}
        >
          {liked ? "♥" : "♡"}
        </button>

        {/* Arrows */}
        <button
          type="button"
          className="luxe-arrow luxe-arrow-prev"
          aria-label="Previous view"
          onPointerDown={(e) => e.stopPropagation()}
          onPointerUp={(e) => e.stopPropagation()}
          onClick={() => go(-1)}
        >
          ‹
        </button>
        <button
          type="button"
          className="luxe-arrow luxe-arrow-next"
          aria-label="Next view"
          onPointerDown={(e) => e.stopPropagation()}
          onPointerUp={(e) => e.stopPropagation()}
          onClick={() => go(1)}
        >
          ›
        </button>

        {/* Dots */}
        <div
          className="luxe-dots"
          role="group"
          aria-label="Choose view"
          onPointerDown={(e) => e.stopPropagation()}
          onPointerUp={(e) => e.stopPropagation()}
        >
          {ANGLE_VIEWS.map((view, idx) => (
            <button
              key={view.key}
              type="button"
              className={`luxe-dot ${idx === index ? "is-active" : ""}`}
              aria-label={`${view.label} view`}
              aria-current={idx === index}
              onClick={() => setIndex(idx)}
            />
          ))}
        </div>
      </div>

      {/* Niche ka info card */}
      <div className="luxe-viewer-info">
        {product.brand && <p className="luxe-info-brand">{product.brand}</p>}
        <h3 className="luxe-info-name">{product.category || productName}</h3>
        {typeof product.price === "number" && (
          <p className="luxe-info-price">₹{product.price.toLocaleString("en-IN")}</p>
        )}

        <div className="luxe-viewer-actions">
          <button
            type="button"
            className={`luxe-add-cart-btn ${addedFeedback ? "added" : ""}`}
            onClick={handleAddToCart}
          >
            {addedFeedback ? "Added ✓" : "Add to Cart"}
          </button>
          <Link to="/contact" className="lv-link">Enquire</Link>
        </div>
      </div>
    </article>
  );
}

// memo: product objects come from a module-level constant catalog, so
// re-renders from filter/search state in parents can skip unchanged cards.
const ProductViewer = memo(ProductViewerInner);
export default ProductViewer;