import React from 'react';
import { FaShoppingBag } from 'react-icons/fa';

function Products() {

  const products = [
    {
      name: "Classic White Shirt",
      price: "₹1,299",
      image: "photo-1596755094514-f87e34085b2c"
    },
    {
      name: "Premium Casual Wear",
      price: "₹1,599",
      image: "photo-1515886657613-9f3515b0c78f"
    },
    {
      name: "Modern Streetwear",
      price: "₹1,899",
      image: "photo-1529139574466-a303027c1d8b"
    },
    {
      name: "Classic Fashion Outfit",
      price: "₹1,499",
      image: "photo-1483985988355-763728e1935b"
    }
  ];

  return (
    <section className="products-section section-padding">
      <div className="container">

        <div className="text-center section-heading">
          <span className="section-label">TRENDING NOW</span>
          <h2>Our Latest Collection</h2>
          <p>Find your perfect style with THREADORA.</p>
        </div>

        <div className="row g-4 mt-3">

          {products.map((product, index) => (
            <div className="col-lg-3 col-md-6" key={index}>

              <div className="product-card">

                <div className="product-img-wrapper">
                  <img
                    src={`https://images.unsplash.com/${product.image}?w=600`}
                    alt={product.name}
                  />
                </div>

                <div className="product-info">
                  <h5>{product.name}</h5>
                  <h6>{product.price}</h6>

                  <button className="btn btn-dark w-100">
                    <FaShoppingBag className="me-2" />
                    View Product
                  </button>
                </div>

              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Products;