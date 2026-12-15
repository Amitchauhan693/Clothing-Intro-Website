import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductViewer from "../Components/ProductViewer";
import Reveal from "../Components/Reveal";
import { PRODUCTS, BRAND_NAMES, CATEGORIES } from "../data/productsData";
import { supabase } from "../lib/supabaseClient";

function Products() {
  const [searchParams] = useSearchParams();
  const urlQuery = searchParams.get("q") || "";

  const [products, setProducts] = useState(PRODUCTS);

  const [brand, setBrand] = useState("All");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState(urlQuery);

  // ========================================
  // FETCH PRODUCTS FROM SUPABASE
  // ========================================

  useEffect(() => {
    let active = true;

    const fetchProducts = async () => {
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
          "Products Loaded From Supabase:",
          data.length
        );

      } catch (error) {
        console.error(
          "Products Database Error:",
          error.message
        );
      }
    };

    fetchProducts();

    return () => {
      active = false;
    };
  }, []);

  // ========================================
  // HEADER SEARCH
  // ========================================

  useEffect(() => {
    setSearch(urlQuery);

    if (urlQuery) {
      setBrand("All");
      setCategory("All");
    }
  }, [urlQuery]);

  // ========================================
  // DYNAMIC BRAND FILTERS
  // ========================================

  const brandNames = useMemo(() => {
    return [
      ...new Set([
        ...BRAND_NAMES,
        ...products.map((product) => product.brand),
      ]),
    ].filter(Boolean);
  }, [products]);

  // ========================================
  // DYNAMIC CATEGORY FILTERS
  // ========================================

  const categories = useMemo(() => {
    return [
      ...new Set([
        ...CATEGORIES,
        ...products.map((product) => product.category),
      ]),
    ].filter(Boolean);
  }, [products]);

  // ========================================
  // FILTER PRODUCTS
  // ========================================

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    return products.filter(
      (p) =>
        (brand === "All" || p.brand === brand) &&
        (category === "All" || p.category === category) &&
        (!q ||
          String(p.name || "").toLowerCase().includes(q) ||
          String(p.brand || "").toLowerCase().includes(q) ||
          String(p.category || "").toLowerCase().includes(q))
    );
  }, [products, brand, category, search]);

  // ========================================
  // CLEAR FILTERS
  // ========================================

  const clearFilters = () => {
    setBrand("All");
    setCategory("All");
    setSearch("");
  };

  // ========================================
  // PRODUCTS PAGE DESIGN
  // ========================================

  return (
    <section
      className="section-padding products-bg"
      style={{
        backgroundImage: `linear-gradient(rgba(15, 10, 8, 0.25), rgba(15, 10, 8, 0.35)), url("${process.env.PUBLIC_URL}/rl-bg.jpg")`,
      }}
    >
      <div className="container">

        {/* PAGE HEADING */}

        <Reveal className="text-center">

          <p className="gold-text">
            SWIPE TO EXPLORE
          </p>

          <h1 className="section-title">
            Luxury Products
          </h1>

        </Reveal>

        {/* SEARCH BOX */}

        <input
          type="search"
          className="form-control search-box"
          placeholder="Search products or brands..."
          aria-label="Search products or brands"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* BRAND FILTER */}

        <div
          className="filter-buttons"
          role="group"
          aria-label="Filter by brand"
        >

          {["All", ...brandNames].map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => setBrand(item)}
              aria-pressed={brand === item}
              className={
                brand === item ? "active-filter" : ""
              }
            >
              {item === "All" ? "All Brands" : item}
            </button>
          ))}

        </div>

        {/* CATEGORY FILTER */}

        <div
          className="filter-buttons"
          role="group"
          aria-label="Filter by category"
        >

          {["All", ...categories].map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={
                category === item ? "active-filter" : ""
              }
            >
              {item}
            </button>
          ))}

        </div>

        {/* PRODUCTS COUNT */}

        <p
          className="products-count"
          role="status"
          aria-live="polite"
        >

          {filtered.length} piece
          {filtered.length === 1 ? "" : "s"}

          {brand !== "All" ? ` · ${brand}` : ""}

          {category !== "All" ? ` · ${category}` : ""}

          {search.trim() ? ` · “${search.trim()}”` : ""}

        </p>

        {/* PRODUCT CARDS */}

        <div className="row g-4 mt-3">

          {filtered.map((product, i) => (

            <div
              className="col-lg-3 col-md-4 col-sm-6"
              key={product.id}
            >

              <Reveal delay={Math.min(i, 8) * 60}>

                <ProductViewer product={product} />

              </Reveal>

            </div>

          ))}

        </div>

        {/* EMPTY SEARCH RESULTS */}

        {filtered.length === 0 && (

          <div
            className="products-empty rl-glass"
            role="status"
          >

            <h2>No pieces match your search</h2>

            <p>
              Try a brand name like Gucci or Zara,
              or a category like Jacket.
            </p>

            <button
              type="button"
              className="gold-btn"
              onClick={clearFilters}
            >
              CLEAR FILTERS
            </button>

          </div>

        )}

      </div>
    </section>
  );
}

export default Products;