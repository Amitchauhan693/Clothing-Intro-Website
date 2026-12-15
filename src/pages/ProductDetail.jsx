import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { Link, useParams } from "react-router-dom";

import ProductViewer from "../Components/ProductViewer";
import Reveal from "../Components/Reveal";

import {
  PRODUCTS,
  VIEWS,
  getProductById,
  getRelatedProducts,
} from "../data/productsData";

import { supabase } from "../lib/supabaseClient";

import {
  readCart,
  writeCart,
  readWishlist,
  writeWishlist,
  toggleId,
  fallbackImg,
} from "../utils/store";

import "./ProductDetail.css";

const SWATCH = {
  White: "#f5f2ea",
  Black: "#171717",
  Navy: "#16283f",
  Blue: "#3b6ea5",
  Brown: "#6b4226",
  Grey: "#8a8f98",
  "Light Blue": "#a9c6de",
  "Dark Blue": "#274b73",
};

const inr = (n) =>
  `₹${Number(n).toLocaleString("en-IN")}`;

// ========================================
// PRODUCT DETAIL
// ========================================

function ProductDetail() {
  const { id } = useParams();

  const [databaseProducts, setDatabaseProducts] =
    useState(null);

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

        // Preserve existing product properties

        const updatedProducts = data.map((item) => {
          const localProduct = PRODUCTS.find(
            (p) => String(p.id) === String(item.id)
          );

          return {
            ...localProduct,
            ...item,

            price: Number(
              item.price ?? localProduct?.price ?? 0
            ),

            originalPrice: Number(
              item.originalPrice ??
              item.original_price ??
              localProduct?.originalPrice ??
              0
            ),

            stockStatus:
              item.stockStatus ??
              item.stock_status ??
              localProduct?.stockStatus,

            images:
              item.images ??
              localProduct?.images ??
              {},

            sizes:
              item.sizes ??
              localProduct?.sizes ??
              [],

            colors:
              item.colors ??
              localProduct?.colors ??
              [],

            tags:
              item.tags ??
              localProduct?.tags ??
              [],
          };
        });

        // Preserve catalog order

        const order = new Map(
          PRODUCTS.map((product, index) => [
            String(product.id),
            index,
          ])
        );

        updatedProducts.sort(
          (a, b) =>
            (order.get(String(a.id)) ?? PRODUCTS.length) -
            (order.get(String(b.id)) ?? PRODUCTS.length)
        );

        setDatabaseProducts(updatedProducts);

        console.log(
          "Product Details Loaded From Supabase:",
          data.length
        );

      } catch (error) {
        console.error(
          "Product Details Database Error:",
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
  // SELECT CURRENT PRODUCT
  // ========================================

  const product = useMemo(() => {
    if (databaseProducts !== null) {
      return databaseProducts.find(
        (item) => String(item.id) === String(id)
      );
    }

    return getProductById(id);

  }, [id, databaseProducts]);

  // ========================================
  // PRODUCT STATES
  // ========================================

  const [viewIndex, setViewIndex] = useState(0);

  const [size, setSize] = useState(
    product?.sizes?.[0] || ""
  );

  const [color, setColor] = useState(
    product?.colors?.[0] || ""
  );

  const [qty, setQty] = useState(1);

  const [added, setAdded] = useState(false);

  const [liked, setLiked] = useState(() =>
    product
      ? readWishlist().includes(product.id)
      : false
  );

  const timer = useRef(null);

  // ========================================
  // RESET PRODUCT SELECTION
  // ========================================

  useEffect(() => {
    clearTimeout(timer.current);

    setViewIndex(0);

    setSize(product?.sizes?.[0] || "");

    setColor(product?.colors?.[0] || "");

    setQty(1);

    setAdded(false);

    setLiked(
      product
        ? readWishlist().includes(product.id)
        : false
    );

  }, [id, product]);

  // ========================================
  // WISHLIST SYNCHRONIZATION
  // ========================================

  useEffect(() => {
    const sync = () => {
      if (product) {
        setLiked(
          readWishlist().includes(product.id)
        );
      }
    };

    sync();

    window.addEventListener(
      "rareluxe-wishlist",
      sync
    );

    window.addEventListener(
      "storage",
      sync
    );

    return () => {
      window.removeEventListener(
        "rareluxe-wishlist",
        sync
      );

      window.removeEventListener(
        "storage",
        sync
      );
    };

  }, [product]);

  useEffect(
    () => () => clearTimeout(timer.current),
    []
  );

  // ========================================
  // RELATED PRODUCTS FROM SUPABASE
  // ========================================

  const related = useMemo(() => {
    if (!product) return [];

    if (databaseProducts === null) {
      return getRelatedProducts(product, 4);
    }

    const otherProducts = databaseProducts.filter(
      (item) =>
        String(item.id) !== String(product.id)
    );

    const sameBrand = otherProducts.filter(
      (item) => item.brand === product.brand
    );

    const sameCategory = otherProducts.filter(
      (item) =>
        item.category === product.category
    );

    const uniqueProducts = new Map();

    [
      ...sameBrand,
      ...sameCategory,
      ...otherProducts,
    ].forEach((item) => {
      uniqueProducts.set(String(item.id), item);
    });

    return Array.from(
      uniqueProducts.values()
    ).slice(0, 4);

  }, [product, databaseProducts]);

  // ========================================
  // PRODUCT NOT FOUND
  // ========================================

  if (!product) {
    return (
      <section className="section-padding pd-page">

        <div className="container text-center">

          <Reveal>

            <p className="gold-text">
              RARE LUXE
            </p>

            <h1 className="section-title">
              Piece Not Found
            </h1>

            <p className="pd-notfound-text">
              This product is not in the current
              collection. Browse the full range
              to discover pieces from our iconic
              brands.
            </p>

            <Link
              to="/products"
              className="gold-btn"
            >
              VIEW ALL PRODUCTS
            </Link>

          </Reveal>

        </div>

      </section>
    );
  }

  const currentView = VIEWS[viewIndex];

  const hasDiscount =
    product.originalPrice &&
    product.originalPrice > product.price;

  const available =
    product.stockStatus === "available";

  // ========================================
  // WISHLIST
  // ========================================

  const toggleLike = () => {
    const next = toggleId(
      readWishlist(),
      product.id
    );

    writeWishlist(next);

    setLiked(
      next.includes(product.id)
    );
  };

  // ========================================
  // ADD TO SHOPPING BAG
  // ========================================

  const handleAddToBag = () => {
    const variantKey =
      `${product.id}|${size}|${color}`;

    const cart = readCart();

    const existing = cart.find(
      (item) =>
        (item.variantKey || item.id) ===
        variantKey
    );

    const nextCart = existing
      ? cart.map((item) =>
          (item.variantKey || item.id) ===
          variantKey
            ? {
                ...item,
                qty: (item.qty || 1) + qty,
              }
            : item
        )
      : [
          ...cart,

          {
            id: product.id,

            variantKey,

            brand: product.brand,

            category: product.category,

            name: product.name,

            price: product.price,

            image:
              product.images?.front || "",

            size,

            color,

            qty,
          },
        ];

    writeCart(nextCart);

    setAdded(true);

    clearTimeout(timer.current);

    timer.current = setTimeout(
      () => setAdded(false),
      1600
    );
  };

  // ========================================
  // PRODUCT DETAIL DESIGN
  // ========================================

  return (
    <section className="pd-page">

      <div className="container">

        {/* BREADCRUMB */}

        <nav
          aria-label="Breadcrumb"
          className="pd-breadcrumb"
        >

          <ol>

            <li>
              <Link to="/">Home</Link>
            </li>

            <li aria-hidden="true">/</li>

            <li>
              <Link to="/products">
                Products
              </Link>
            </li>

            <li aria-hidden="true">/</li>

            <li>
              <Link to="/brands">
                {product.brand}
              </Link>
            </li>

            <li aria-hidden="true">/</li>

            <li aria-current="page">
              {product.name}
            </li>

          </ol>

        </nav>

        <div className="pd-layout">

          {/* FOUR-ANGLE GALLERY */}

          <div className="pd-gallery">

            <div className="pd-main-stage">

              <img
                key={currentView.key}
                src={
                  product.images?.[
                    currentView.key
                  ] || fallbackImg(product.name)
                }
                alt={`${product.name} - ${currentView.label} view`}
                width="800"
                height="1000"
                loading={
                  viewIndex === 0
                    ? "eager"
                    : "lazy"
                }
                decoding="async"
                onError={(e) => {
                  e.currentTarget.onerror = null;

                  e.currentTarget.src =
                    fallbackImg(product.name);
                }}
              />

              {product.featured && (
                <span className="pd-featured-badge">
                  Featured
                </span>
              )}

            </div>

            {/* PRODUCT THUMBNAILS */}

            <div
              className="pd-thumbs"
              role="group"
              aria-label="Choose view"
            >

              {VIEWS.map((view, idx) => (

                <button
                  key={view.key}
                  type="button"
                  className={`pd-thumb ${
                    idx === viewIndex
                      ? "is-active"
                      : ""
                  }`}
                  aria-label={`${view.label} view`}
                  aria-pressed={
                    idx === viewIndex
                  }
                  onClick={() =>
                    setViewIndex(idx)
                  }
                >

                  <img
                    src={
                      product.images?.[
                        view.key
                      ] ||
                      fallbackImg(product.name)
                    }
                    alt=""
                    width="200"
                    height="250"
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      e.currentTarget.onerror =
                        null;

                      e.currentTarget.src =
                        fallbackImg(product.name);
                    }}
                  />

                  <span>{view.label}</span>

                </button>

              ))}

            </div>

          </div>

          {/* PRODUCT INFORMATION */}

          <div className="pd-info rl-glass">

            <p className="pd-brand">
              {product.brand}
            </p>

            <h1 className="pd-name">
              {product.name}
            </h1>

            <p className="pd-category">
              {product.category}
            </p>

            {/* PRICE */}

            <p className="pd-price">

              <strong>
                {inr(product.price)}
              </strong>

              {hasDiscount && (
                <>
                  {" "}
                  <s>
                    {inr(product.originalPrice)}
                  </s>
                </>
              )}

            </p>

            {/* AVAILABILITY */}

            <p
              className={`pd-availability ${
                available ? "is-available" : ""
              }`}
              role="status"
            >

              <span
                className="pd-availability-dot"
                aria-hidden="true"
              />

              {available
                ? "Available to enquire"
                : "Availability to be confirmed"}

            </p>

            {/* DESCRIPTION */}

            <p className="pd-description">
              {product.description}
            </p>

            {/* SIZE SELECTION */}

            {product.sizes?.length > 0 && (

              <div className="pd-option-group">

                <p
                  className="pd-option-label"
                  id="pd-size-label"
                >
                  Size
                </p>

                <div
                  className="pd-options"
                  role="group"
                  aria-labelledby="pd-size-label"
                >

                  {product.sizes.map((s) => (

                    <button
                      key={s}
                      type="button"
                      className={`pd-option ${
                        s === size
                          ? "is-active"
                          : ""
                      }`}
                      aria-pressed={s === size}
                      onClick={() => setSize(s)}
                    >
                      {s}
                    </button>

                  ))}

                </div>

              </div>

            )}

            {/* COLOUR SELECTION */}

            {product.colors?.length > 0 && (

              <div className="pd-option-group">

                <p
                  className="pd-option-label"
                  id="pd-color-label"
                >
                  Colour — {color}
                </p>

                <div
                  className="pd-options"
                  role="group"
                  aria-labelledby="pd-color-label"
                >

                  {product.colors.map((c) => (

                    <button
                      key={c}
                      type="button"
                      className={`pd-option ${
                        c === color
                          ? "is-active"
                          : ""
                      }`}
                      aria-pressed={c === color}
                      aria-label={`Colour ${c}`}
                      onClick={() =>
                        setColor(c)
                      }
                    >

                      <span
                        className="pd-swatch"
                        style={{
                          backgroundColor:
                            SWATCH[c] ||
                            "#d9b66e",
                        }}
                        aria-hidden="true"
                      />

                      {c}

                    </button>

                  ))}

                </div>

              </div>

            )}

            {/* QUANTITY */}

            <div className="pd-option-group">

              <p
                className="pd-option-label"
                id="pd-qty-label"
              >
                Quantity
              </p>

              <div
                className="pd-qty"
                role="group"
                aria-labelledby="pd-qty-label"
              >

                <button
                  type="button"
                  aria-label="Decrease quantity"
                  disabled={qty <= 1}
                  onClick={() =>
                    setQty((q) =>
                      Math.max(1, q - 1)
                    )
                  }
                >
                  −
                </button>

                <span aria-live="polite">
                  {qty}
                </span>

                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() =>
                    setQty((q) => q + 1)
                  }
                >
                  +
                </button>

              </div>

            </div>

            {/* PRODUCT ACTIONS */}

            <div className="pd-actions">

              <button
                type="button"
                className={`gold-btn pd-add-btn ${
                  added ? "is-added" : ""
                }`}
                onClick={handleAddToBag}
              >

                {added
                  ? "Added to Bag ✓"
                  : "Add to Bag"}

              </button>

              <button
                type="button"
                className={`pd-wishlist-btn ${
                  liked ? "is-active" : ""
                }`}
                aria-pressed={liked}
                aria-label={
                  liked
                    ? "Remove from wishlist"
                    : "Add to wishlist"
                }
                onClick={toggleLike}
              >

                {liked
                  ? "♥ Saved"
                  : "♡ Wishlist"}

              </button>

              <Link
                to="/contact"
                className="pd-enquire-link"
              >
                Enquire
              </Link>

            </div>

            {/* PRODUCT NOTICE */}

            <p
              className="rl-notice pd-note"
              role="status"
            >
              Sizes and colourways are standard
              placeholders and are confirmed on
              enquiry. Checkout is not enabled —
              your bag stays saved in this browser.
            </p>

            {/* PRODUCT TAGS */}

            {product.tags?.length > 0 && (

              <ul
                className="pd-tags"
                aria-label="Product tags"
              >

                {product.tags.map((tag) => (

                  <li key={tag}>

                    {String(tag).replace(
                      /-/g,
                      " "
                    )}

                  </li>

                ))}

              </ul>

            )}

          </div>

        </div>

        {/* RELATED PRODUCTS */}

        {related.length > 0 && (

          <div className="pd-related">

            <Reveal className="text-center">

              <p className="gold-text">
                COMPLETE THE LOOK
              </p>

              <h2 className="section-title pd-related-title">
                You May Also Like
              </h2>

            </Reveal>

            <div className="row g-4">

              {related.map((item, i) => (

                <div
                  className="col-lg-3 col-md-4 col-sm-6"
                  key={item.id}
                >

                  <Reveal
                    delay={Math.min(i, 8) * 60}
                  >

                    <ProductViewer
                      product={item}
                    />

                  </Reveal>

                </div>

              ))}

            </div>

          </div>

        )}

      </div>

    </section>
  );
}

export default ProductDetail;