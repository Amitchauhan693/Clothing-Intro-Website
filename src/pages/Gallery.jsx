import React from "react";
import "./Gallery.css";

function Gallery() {
  const images = [
    {
      title: "THE ATELIER",
      image: "/images/atelier.jpg",
      className: "atelier"
    },
    {
      title: "EXPLORE STORY ↗",
      image: "/images/explore-story.jpg",
      className: "story"
    },
    {
      title: "THE DETAILS",
      image: "/images/details-clothing.jpg",
      className: "clothing"
    },
    {
      title: "MODERN ICONS",
      image: "/images/modern-icons.jpg",
      className: "modern"
    },
    {
      title: "TIMELESS TAILORING",
      image: "/images/timeless-tailoring.jpg",
      className: "tailoring"
    },
    {
      title: "THE DETAILS",
      image: "/images/luxury-details.jpg",
      className: "luxury"
    }
  ];

  return (
    <section className="gallery-page">

      <div className="gallery-heading">

        <div className="gallery-top-line">
          <span></span>
          A WORLD OF RARE LUXE
          <span></span>
        </div>

        <h1>THE STYLE JOURNAL</h1>

        <p>A curated view of timeless style.</p>

        <div className="heading-line"></div>

      </div>

      <div className="luxury-gallery">

        {images.map((item, index) => (
          <div
            className={`gallery-card ${item.className}`}
            key={index}
          >

            <img src={item.image} alt={item.title} />

            <div className="gallery-overlay">
              <h3>{item.title}</h3>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Gallery;