import React from "react";

function Gallery() {
  const images = [
    "photo-1441986300917-64674bd600d8",
    "photo-1483985988355-763728e1935b",
    "photo-1490481651871-ab68de25d43d",
    "photo-1487222477894-8943e31ef7b2",
    "photo-1515886657613-9f3515b0c78f",
    "photo-1529139574466-a303027c1d8b"
  ];

  return (
    <section className="section-padding">
      <div className="container text-center">
        <p className="gold-text">STYLE INSPIRATION</p>
        <h1 className="section-title">FASHION GALLERY</h1>

        <div className="row g-4 mt-4">
          {images.map((image, index) => (
            <div className="col-md-4 col-sm-6" key={index}>
              <div className="gallery-image">
                <img
                  src={`https://images.unsplash.com/${image}?auto=format&fit=crop&w=800&q=85`}
                  alt="Fashion Gallery"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;