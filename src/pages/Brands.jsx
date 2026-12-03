import React from "react";

function Brands() {
  const brands = [
    "U.S. POLO ASSN.",
    "RALPH LAUREN",
    "LOUIS PHILIPPE",
    "GUCCI",
    "ZARA",
    "TOMMY HILFIGER"
  ];

  return (
    <section className="section-padding">
      <div className="container text-center">

        <p className="gold-text">ICONIC FASHION HOUSES</p>
        <h1 className="section-title">OUR BRANDS</h1>

        <p className="section-description">
          Explore a selection of globally recognised fashion labels.
        </p>

        <div className="row g-4 mt-4">

          {brands.map((brand, index) => (
            <div className="col-md-4" key={index}>
              <div className="brand-card">
                <h3>{brand}</h3>
                <span>DISCOVER COLLECTION →</span>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Brands;