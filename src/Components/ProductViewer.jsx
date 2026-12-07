import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./ProductViewer.css";

// Order: Front, Back, Left, Right (labels ab dikhte nahi, sirf dots + swipe)
const ANGLE_VIEWS = [
  { key: "front", label: "Front" },
  { key: "back", label: "Back" },
  { key: "left", label: "Left" },
  { key: "right", label: "Right" },
];


// Wishlist browser me save hoti hai (alag context file ki zaroorat nahi)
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
  } catch {
    /* storage band ho to bhi chalega */
  }
};

// Photo na mile to halka LV-style placeholder dikhega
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

// Ek poora card: photo + wishlist (upar right) + dots + niche info card
function ProductViewer({ product = {} }) {
  const [index, setIndex] = useState(0);
  const startX = useRef(null);
  const total = ANGLE_VIEWS.length;

  const productName = product.name || product.title || "Couture Item";
  const itemId = product.id || productName;
  const [liked, setLiked] = useState(() => readWishlist().includes(itemId));

  const toggleLike = (e) => {
    e.stopPropagation();
    const ids = readWishlist();
    const next = ids.includes(itemId) ? ids.filter((x) => x !== itemId) : [...ids, itemId];
    writeWishlist(next);
    setLiked(next.includes(itemId));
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
          alt={`${productName} - ${current.label}`}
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

        {/* Arrows (sirf mouse wale device par dikhte hain) */}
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

        {/* Front/Back/Left/Right ke text buttons hata diye: ab sirf chhote dots */}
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
        <Link to="/contact" className="lv-link">Contact Us</Link>
      </div>
    </article>
  );
}

export default ProductViewer;