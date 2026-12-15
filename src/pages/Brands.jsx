import React, { useEffect, useState } from "react";
import { brands as localBrands } from "../data/brandsData";
import { PRODUCTS } from "../data/productsData";
import { supabase } from "../lib/supabaseClient";
import ProductViewer from "../Components/ProductViewer";
import Reveal from "../Components/Reveal";
import "./Brands.css";

function Brands() {
  const [brands, setBrands] = useState(localBrands);
  const [products, setProducts] = useState(PRODUCTS);

  const [activeBrand, setActiveBrand] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");

  // ========================================
  // FETCH BRANDS FROM SUPABASE
  // ========================================

  useEffect(() => {
    let active = true;

    const fetchBrands = async () => {
      try {
        const { data, error } = await supabase
          .from("brands")
          .select("*")
          .order("id", { ascending: true });

        if (error) throw error;

        if (!active) return;

        const updatedBrands = data.map((brand) => {
          const localBrand = localBrands.find(
            (item) => item.slug === brand.slug
          );

          return {
            ...localBrand,
            ...brand,
            image: brand.image_url || localBrand?.image || "",
          };
        });

        setBrands(updatedBrands);

        console.log(
          "Brands Loaded From Supabase:",
          data.length
        );

      } catch (error) {
        console.error(
          "Brands Database Error:",
          error.message
        );
      }
    };

    fetchBrands();

    return () => {
      active = false;
    };
  }, []);

  // ========================================
  // FETCH BRAND PRODUCTS FROM SUPABASE
  // ========================================

  useEffect(() => {
    let active = true;

    const fetchBrandProducts = async () => {
      try {
        const { data, error } = await supabase
          .from("products")
          .select("*");

        if (error) throw error;

        if (!active) return;

        // Preserve existing product order

        const order = new Map(
          PRODUCTS.map((product, index) => [
            product.id,
            index,
          ])
        );

        const sortedProducts = [...data].sort(
          (a, b) =>
            (order.get(a.id) ?? PRODUCTS.length) -
            (order.get(b.id) ?? PRODUCTS.length)
        );

        setProducts(sortedProducts);

        console.log(
          "Brand Collections Loaded From Supabase:",
          data.length
        );

      } catch (error) {
        console.error(
          "Brand Collections Database Error:",
          error.message
        );
      }
    };

    fetchBrandProducts();

    return () => {
      active = false;
    };
  }, []);

  // ========================================
  // OPEN BRAND COLLECTION
  // ========================================

  const openBrand = (brand) => {
    setActiveBrand(brand);
    setActiveCategory("All");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ========================================
  // CLOSE BRAND COLLECTION
  // ========================================

  const closeBrand = () => {
    setActiveBrand(null);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ========================================
  // BRAND COLLECTION PAGE
  // ========================================

  if (activeBrand) {
    // Fetch selected brand's products

    const brandProducts = products.filter(
      (product) =>
        String(product.brand || "").trim().toLowerCase() ===
        String(activeBrand.name || "").trim().toLowerCase()
    );

    // Show unique available categories

    const availableCategories = [
      ...new Set(
        brandProducts.map((product) => product.category)
      ),
    ];

    // Category filter

    const visible =
      activeCategory === "All"
        ? brandProducts
        : brandProducts.filter(
            (product) =>
              product.category === activeCategory
          );

    return (
      <section className="brands-page collection-page">
        <div className="container">

          <button
            type="button"
            className="brand-back"
            onClick={closeBrand}
          >
            ← BACK TO BRANDS
          </button>

          <div className="text-center collection-heading">

            <p className="gold-text">
              EXCLUSIVE COLLECTION
            </p>

            <h1>{activeBrand.name}</h1>

            <p>
              Discover the latest fashion collection.
            </p>

          </div>

          {/* CATEGORY FILTER */}

          <div
            className="category-filter"
            role="group"
            aria-label="Filter by category"
          >

            {["All", ...availableCategories].map(
              (category) => (

                <button
                  type="button"
                  key={category}
                  aria-pressed={
                    activeCategory === category
                  }
                  className={
                    activeCategory === category
                      ? "chip active"
                      : "chip"
                  }
                  onClick={() =>
                    setActiveCategory(category)
                  }
                >
                  {category}
                </button>

              )
            )}

          </div>

          {/* PRODUCT CARDS */}

          <div className="row g-4">

            {visible.map((product, i) => (

              <div
                className="col-lg-3 col-md-4 col-sm-6"
                key={product.id}
              >

                <Reveal
                  delay={Math.min(i, 8) * 60}
                  className="product-card"
                >

                  <ProductViewer product={product} />

                </Reveal>

              </div>

            ))}

          </div>

          {/* NO PRODUCTS AVAILABLE */}

          {visible.length === 0 && (
            <div
              className="text-center mt-5"
              role="status"
            >
              <p className="gold-text">
                No products available in this collection.
              </p>
            </div>
          )}

        </div>
      </section>
    );
  }

  // ========================================
  // MAIN BRANDS PAGE
  // ========================================

  return (
    <section className="brands-page">

      {/* LUXURY CAR BACKGROUND */}

      <div className="brands-bg"></div>
      <div className="brands-overlay"></div>

      <div className="container brands-container">

        {/* HEADING */}

        <div className="brands-heading">

          <div className="heading-overline">

            <span></span>

            ICONIC FASHION HOUSES

            <span></span>

          </div>

          <h1>
            OUR <span>BRANDS</span>
          </h1>

          <p>
            Discover the world of timeless luxury fashion.
          </p>

        </div>

        {/* BRAND PHOTOS FROM SUPABASE */}

        <div className="brands-gallery">

          {brands.map((brand, index) => (

            <button
              type="button"
              className="brand-image-card brand-enter"
              key={brand.slug}
              style={{
                animationDelay: `${index * 90}ms`,
              }}
              onClick={() => openBrand(brand)}
              aria-label={`Explore ${brand.name}`}
            >

              <img
                src={brand.image}
                alt={`${brand.name} collection`}
                width="1400"
                height="875"
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  const fallback = localBrands.find(
                    (item) => item.slug === brand.slug
                  )?.image;

                  if (
                    fallback &&
                    e.currentTarget.getAttribute("src") !== fallback
                  ) {
                    e.currentTarget.src = fallback;
                  }
                }}
              />

              <div
                className="brand-glass"
                aria-hidden="true"
              >

                <span className="brand-index">
                  0{index + 1}
                </span>

                <span className="brand-arrow">
                  ↗
                </span>

              </div>

            </button>

          ))}

        </div>

        {/* BOTTOM GLASS BAR */}

        <div className="brands-bottom-glass glass-panel">

          <div className="bottom-label">
            <span>✧</span>
            PREMIUM COLLECTION
          </div>

          <div className="bottom-label">
            <span>◇</span>
            TIMELESS STYLE
          </div>

          <div className="bottom-label">
            <span>♛</span>
            RARE LUXE
          </div>

        </div>

      </div>
    </section>
  );
}

export default Brands;