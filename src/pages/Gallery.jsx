import React from "react";
import Reveal from "../Components/Reveal";
import "./Gallery.css";

const IMAGES = [
  { title: "THE ATELIER", image: "/images/atelier.jpg", className: "atelier", width: 653, height: 369 },
  { title: "EXPLORE STORY ↗", image: "/images/explore-story.jpg", className: "story", width: 426, height: 181 },
  { title: "THE DETAILS", image: "/images/details-clothing.jpg", className: "clothing", width: 426, height: 135, alt: "Close-up of clothing details from the RARE LUXE collection" },
  { title: "MODERN ICONS", image: "/images/modern-icons.jpg", className: "modern", width: 327, height: 369 },
  { title: "TIMELESS TAILORING", image: "/images/timeless-tailoring.jpg", className: "tailoring", width: 712, height: 158 },
  { title: "THE DETAILS", image: "/images/luxury-details.jpg", className: "luxury", width: 712, height: 158, alt: "Fine luxury fashion details and craftsmanship" },
];

function Gallery() {
  return (
    <section className="gallery-page">
      <Reveal className="gallery-heading">
        <div className="gallery-top-line" aria-hidden="true">
          <span></span>
          A WORLD OF RARE LUXE
          <span></span>
        </div>

        <h1>THE STYLE JOURNAL</h1>

        <p>A curated view of timeless style.</p>

        <div className="heading-line" aria-hidden="true"></div>
      </Reveal>

      <div className="luxury-gallery">
        {IMAGES.map((item, index) => (
          <figure
            className={`gallery-card gallery-enter ${item.className}`}
            key={`${item.image}-${index}`}
            style={{ animationDelay: `${index * 90}ms` }}
          >
            <img
              src={item.image}
              alt={item.alt || `${item.title} — RARE LUXE editorial photograph`}
              width={item.width}
              height={item.height}
              loading="lazy"
              decoding="async"
            />

            <figcaption className="gallery-overlay">
              <h2>{item.title}</h2>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export default Gallery;
