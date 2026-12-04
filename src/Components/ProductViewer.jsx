import React, { useRef, useState } from "react";
import { VIEWS } from "../data/brandsData";

// Photo na mile to ye placeholder dikhega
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

  const go = (step) => setIndex((i) => (i + step + total) % total);

  const onPointerDown = (e) => {
    startX.current = e.clientX;
  };

  const onPointerUp = (e) => {
    if (startX.current === null) return;
    const diff = e.clientX - startX.current;
    startX.current = null;
    if (diff < -40) go(1);   // left swipe -> next view
    if (diff > 40) go(-1);   // right swipe -> previous view
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  };

  const current = VIEWS[index];

  return (
    <div className="pv">
      <div
        className="pv-stage"
        tabIndex={0}
        role="group"
        aria-label={`${product.name}, ${current.label} view. Arrow keys se view badlo.`}
        onPointerDown={onPointerDown}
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

export default ProductViewer;