import React from 'react';

function Gallery() {

  const images = [
    "photo-1483985988355-763728e1935b",
    "photo-1529139574466-a303027c1d8b",
    "photo-1515886657613-9f3515b0c78f",
    "photo-1539109136881-3be0616acf4b",
    "photo-1490481651871-ab68de25d43d",
    "photo-1509631179647-0177331693ae"
  ];

  return (
    <section className="gallery-section section-padding">
      <div className="container">

        <div className="text-center section-heading">
          <span className="section-label">OUR COLLECTION</span>
          <h2>Fashion Inspiration Gallery</h2>
          <p>Explore the world of modern fashion.</p>
        </div>

        <div className="row g-3">
          {images.map((img, index) => (
            <div className="col-md-4 col-6" key={index}>
              <img
                src={`https://images.unsplash.com/${img}?w=700`}
                className="img-fluid gallery-img"
                alt="Fashion Collection"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Gallery;