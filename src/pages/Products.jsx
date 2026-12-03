import React, { useState } from "react";
import { FaHeart } from "react-icons/fa";

function Products() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [wishlist, setWishlist] = useState([]);

  const products = [
    {
      name: "Premium Denim Jacket",
      brand: "Zara",
      category: "Jackets",
      price: 2999,
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5"
    },
    {
      name: "Classic White T-Shirt",
      brand: "Ralph Lauren",
      category: "T-Shirts",
      price: 1999,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
    },
    {
      name: "Premium Casual Shirt",
      brand: "Louis Philippe",
      category: "Shirts",
      price: 2499,
      image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10"
    },
    {
      name: "Classic Denim Jeans",
      brand: "Tommy Hilfiger",
      category: "Denim Jeans",
      price: 3499,
      image: "https://images.unsplash.com/photo-1542272604-787c3835535d"
    },
    {
      name: "Modern Cargo Trousers",
      brand: "U.S. Polo Assn.",
      category: "Trousers",
      price: 2799,
      image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a"
    },
    {
      name: "Luxury Hoodie",
      brand: "Gucci",
      category: "Sweatshirts",
      price: 4999,
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7"
    }
  ];

  const categories = [
    "All",
    "Jackets",
    "T-Shirts",
    "Shirts",
    "Denim Jeans",
    "Trousers",
    "Sweatshirts"
  ];

  const toggleWishlist = (name) => {
    setWishlist((previous) =>
      previous.includes(name)
        ? previous.filter((item) => item !== name)
        : [...previous, name]
    );
  };

  const filteredProducts = products.filter((product) =>
    (category === "All" || product.category === category) &&
    `${product.name} ${product.brand}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="section-padding">
      <div className="container">

        <div className="text-center">
          <p className="gold-text">CURATED FOR YOU</p>
          <h1 className="section-title">OUR COLLECTION</h1>
        </div>

        <input
          type="text"
          className="form-control search-box"
          placeholder="Search products or brands..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="filter-buttons">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={category === item ? "active-filter" : ""}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="row g-4 mt-3">

          {filteredProducts.map((product, index) => (
            <div className="col-md-4 col-sm-6" key={index}>
              <div className="product-card">

                <div className="product-image">
                  <img src={product.image} alt={product.name} />

                  <button
                    className="wishlist-btn"
                    onClick={() => toggleWishlist(product.name)}
                  >
                    <FaHeart color={
                      wishlist.includes(product.name) ? "#d4af37" : "white"
                    } />
                  </button>
                </div>

                <div className="product-info">
                  <p className="gold-text">{product.brand}</p>
                  <h5>{product.name}</h5>
                  <h5 className="gold-heading">
                    ₹{product.price.toLocaleString("en-IN")}
                  </h5>
                </div>

              </div>
            </div>
          ))}

          {filteredProducts.length === 0 && (
            <p className="text-center mt-5">No products found.</p>
          )}

        </div>

        <p className="text-center gold-text mt-5">
          YOUR WISHLIST: {wishlist.length} ITEMS
        </p>

      </div>
    </section>
  );
}

export default Products;