import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import "./Header.css";
import { PRODUCTS } from "../data/productsData";
import {
  readWishlist,
  readCart,
  writeCart,
  readUser,
  writeUser,
  fallbackImg,
} from "../utils/store";

const inr = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

// Multi-page app: every nav entry is a real route (never #section anchors).
const NAV_LINKS = [
  { label: "Home", to: "/", end: true },
  { label: "Gallery", to: "/gallery" },
  { label: "Brands", to: "/brands" },
  { label: "Products", to: "/products" },
  { label: "About", to: "/about" },
  { label: "FAQs", to: "/faqs" },
];

// Cart lines are keyed by variantKey ("id|size|color") so the same product
// in a different size/colour stays a separate line. Legacy items saved
// before variants existed have no variantKey and match by plain id.
const lineKey = (item) => item.variantKey || item.id;

const ICON_PATHS = {
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  heart: (
    <path d="M12 20s-7-4.5-9-9.2C1.8 7.6 3.6 4.5 6.9 4.5c2 0 3.5 1 5.1 3 1.6-2 3.1-3 5.1-3 3.3 0 5.1 3.1 3.9 6.3C19 15.5 12 20 12 20Z" />
  ),
  bag: (
    <>
      <path d="M5 8h14l-1 12H6L5 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6 6 18" />,
};

function Icon({ name, size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {ICON_PATHS[name]}
    </svg>
  );
}

/* ---------------- Search dropdown ---------------- */
function SearchPanel({ query, setQuery, onClose }) {
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), 60);
    return () => clearTimeout(t);
  }, []);

  const term = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!term) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.brand.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term)
    ).slice(0, 6);
  }, [term]);

  const submit = (e) => {
    e.preventDefault();
    const q = query.trim();
    onClose();
    navigate(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
  };

  return (
    <div className="hdr-search" role="search">
      <form onSubmit={submit}>
        <Icon name="search" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products, brands…"
          aria-label="Search products or brands"
        />
        <button type="button" className="hdr-close" onClick={onClose} aria-label="Close search">
          <Icon name="close" />
        </button>
      </form>

      {term && (
        <ul className="hdr-search__results">
          {results.length ? (
            results.map((p) => (
              <li key={p.id}>
                <Link to={`/products/${p.id}`} onClick={onClose}>
                  <img
                    src={p.images?.front || ""}
                    alt=""
                    width="40"
                    height="50"
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = fallbackImg(p.name);
                    }}
                  />
                  <span className="hdr-search__name">{p.name}</span>
                  <span className="hdr-muted">{inr(p.price)}</span>
                </Link>
              </li>
            ))
          ) : (
            <li className="hdr-empty">
              No pieces found for “{query.trim()}”. Try a brand like Gucci or a category like Jacket.
            </li>
          )}
        </ul>
      )}
    </div>
  );
}

/* ---------------- Bag drawer ---------------- */
function BagDrawer({ items, onClose }) {
  const closeRef = useRef(null);
  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  const total = items.reduce((sum, i) => sum + (i.price || 0) * (i.qty || 1), 0);

  const updateQty = (item, delta) => {
    const next = items
      .map((i) => (lineKey(i) === lineKey(item) ? { ...i, qty: (i.qty || 1) + delta } : i))
      .filter((i) => (i.qty || 1) >= 1);
    writeCart(next);
  };

  const removeItem = (item) => {
    writeCart(items.filter((i) => lineKey(i) !== lineKey(item)));
  };

  // The site does not sell directly — the bag button composes an enquiry
  // email listing the items instead of pretending to check out.
  const mailto = useMemo(() => {
    const lines = items.map(
      (i) =>
        `- ${i.name}${i.size ? ` (Size ${i.size}` : ""}${i.size && i.color ? ", " : ""}${i.color ? `Colour ${i.color}` : ""}${i.size || i.color ? ")" : ""} × ${i.qty || 1} — ${inr((i.price || 0) * (i.qty || 1))}`
    );
    const body = `Hello RARE LUXE,\n\nI would like to enquire about:\n\n${lines.join("\n")}\n\nTotal: ${inr(total)}\n\nThank you.`;
    return `mailto:support@rareluxe.com?subject=${encodeURIComponent("RARE LUXE bag enquiry")}&body=${encodeURIComponent(body)}`;
  }, [items, total]);

  return (
    <aside className="hdr-drawer glass-panel" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <div className="hdr-drawer__head">
        <h2>Shopping Bag ({items.reduce((s, i) => s + (i.qty || 1), 0)})</h2>
        <button ref={closeRef} type="button" className="hdr-close" onClick={onClose} aria-label="Close bag">
          <Icon name="close" />
        </button>
      </div>

      <div className="hdr-drawer__body">
        {items.length === 0 ? (
          <div className="hdr-empty">
            <p>Your shopping bag is empty.</p>
            <Link to="/products" className="hdr-link" onClick={onClose}>
              Explore the collection
            </Link>
          </div>
        ) : (
          <ul className="hdr-list">
            {items.map((item) => (
              <li key={lineKey(item)}>
                <img
                  src={item.image || fallbackImg(item.name)}
                  alt=""
                  width="72"
                  height="90"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = fallbackImg(item.name);
                  }}
                />
                <div className="hdr-list__info">
                  <p className="hdr-list__name">{item.name}</p>
                  {(item.size || item.color) && (
                    <p className="hdr-muted">
                      {[item.size && `Size ${item.size}`, item.color && `Colour ${item.color}`]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  )}
                  <p className="hdr-muted">{inr(item.price)}</p>
                  <div className="hdr-qty" role="group" aria-label={`Quantity for ${item.name}`}>
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${item.name}`}
                      onClick={() => updateQty(item, -1)}
                    >
                      −
                    </button>
                    <span aria-live="polite">{item.qty || 1}</span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${item.name}`}
                      onClick={() => updateQty(item, 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  className="hdr-close"
                  aria-label={`Remove ${item.name} from bag`}
                  onClick={() => removeItem(item)}
                >
                  <Icon name="close" size={16} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {items.length > 0 && (
        <div className="hdr-drawer__foot">
          <div className="hdr-row">
            <span>Subtotal</span>
            <strong>{inr(total)}</strong>
          </div>
          <a href={mailto} className="hdr-primary">
            Enquire by Email
          </a>
          <p className="hdr-notice" role="note">
            RARE LUXE doesn’t sell directly — this opens your email app with your bag listed.
            Purchases are completed with the brands’ official retailers.
          </p>
        </div>
      )}
    </aside>
  );
}

/* ---------------- Account panel ---------------- */
function AccountPanel({ user, onSignIn, onSignOut, onClose }) {
  const [form, setForm] = useState({ name: "", email: "" });
  const [error, setError] = useState("");
  const firstFieldRef = useRef(null);

  useEffect(() => {
    firstFieldRef.current?.focus();
  }, []);

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    if (!name) return setError("Please enter your name.");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Please enter a valid email address.");
    onSignIn({ name, email });
    onClose();
  };

  return (
    <div className="hdr-modal glass-panel" role="dialog" aria-modal="true" aria-label="Account">
      <button type="button" className="hdr-close hdr-modal__close" onClick={onClose} aria-label="Close account panel">
        <Icon name="close" />
      </button>

      {user ? (
        <div className="hdr-profile">
          <h2>Hi, {user.name}</h2>
          <p className="hdr-muted">{user.email}</p>
          <nav className="hdr-profile__nav" aria-label="Account">
            <Link to="/wishlist" className="hdr-link" onClick={onClose}>
              My Wishlist
            </Link>
            <Link to="/products" className="hdr-link" onClick={onClose}>
              Continue Shopping
            </Link>
          </nav>
          <button
            type="button"
            className="hdr-primary"
            onClick={() => {
              onSignOut();
              onClose();
            }}
          >
            Sign out
          </button>
        </div>
      ) : (
        <>
          <h2 className="hdr-modal__title">Welcome to RARE LUXE</h2>
          <form className="hdr-form" onSubmit={submit} noValidate>
            <label>
              Name
              <input
                ref={firstFieldRef}
                type="text"
                value={form.name}
                onChange={set("name")}
                autoComplete="name"
                required
              />
            </label>
            <label>
              Email
              <input
                type="email"
                value={form.email}
                onChange={set("email")}
                autoComplete="email"
                required
              />
            </label>
            {error && (
              <p className="hdr-error" role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="hdr-primary">
              Save Details
            </button>
          </form>
          <p className="hdr-notice" role="note">
            Saved on this device only — there is no account backend and no password is stored.
            Purchases are completed with the brands’ official retailers.
          </p>
        </>
      )}
    </div>
  );
}

/* ---------------- Header ---------------- */
export default function Header() {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [panel, setPanel] = useState(null); // null | "search" | "bag" | "account"
  const [searchQuery, setSearchQuery] = useState("");
  const [wishlistIds, setWishlistIds] = useState(() => readWishlist());
  const [cartItems, setCartItems] = useState(() => readCart());
  const [user, setUser] = useState(() => readUser());
  const prevPathname = useRef(location.pathname);

  const closePanel = useCallback(() => setPanel(null), []);
  const togglePanel = (name) => setPanel((p) => (p === name ? null : name));

  // Home: transparent over the hero, solid after scrolling a little.
  useEffect(() => {
    if (!isHome) {
      setScrolled(false);
      return undefined;
    }
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  // Keep badges in sync with writes from any page (and other tabs).
  useEffect(() => {
    const syncWishlist = () => setWishlistIds(readWishlist());
    const syncCart = () => setCartItems(readCart());
    const syncUser = () => setUser(readUser());
    window.addEventListener("rareluxe-wishlist", syncWishlist);
    window.addEventListener("rareluxe-cart", syncCart);
    window.addEventListener("rareluxe-user", syncUser);
    window.addEventListener("storage", syncWishlist);
    window.addEventListener("storage", syncCart);
    window.addEventListener("storage", syncUser);
    return () => {
      window.removeEventListener("rareluxe-wishlist", syncWishlist);
      window.removeEventListener("rareluxe-cart", syncCart);
      window.removeEventListener("rareluxe-user", syncUser);
      window.removeEventListener("storage", syncWishlist);
      window.removeEventListener("storage", syncCart);
      window.removeEventListener("storage", syncUser);
    };
  }, []);

  // Wishlist page "Sign In" button and the /login redirect open this panel.
  useEffect(() => {
    const openAccount = () => setPanel("account");
    window.addEventListener("rareluxe-open-login", openAccount);
    return () => window.removeEventListener("rareluxe-open-login", openAccount);
  }, []);

  // Panels close on route change — except the /login → home arrival, whose
  // whole job is to land home with the account panel open.
  useEffect(() => {
    const prev = prevPathname.current;
    prevPathname.current = location.pathname;
    if (prev === "/login" && location.pathname === "/") return;
    setPanel(null);
  }, [location.pathname]);

  // Esc closes any panel; page scroll locks behind bag/account drawers.
  useEffect(() => {
    if (!panel) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") closePanel();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    if (panel !== "search") document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [panel, closePanel]);

  const cartCount = cartItems.reduce((sum, i) => sum + (i.qty || 1), 0);
  const searchOpen = panel === "search";

  return (
    <>
      <header
        className={[
          "site-header",
          isHome ? "site-header--home" : "site-header--inner",
          scrolled || searchOpen ? "is-scrolled" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <div className="site-header__inner">
          <Link to="/" className="site-header__logo" aria-label="RARE LUXE home">
            RARE LUXE
          </Link>

          <nav className="site-header__nav" aria-label="Main">
            <ul>
              {NAV_LINKS.map(({ label, to, end }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={end}
                    className={({ isActive }) => (isActive ? "is-active" : "")}
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-header__actions">
            <Link to="/contact" className="site-header__contact">
              Contact Us
            </Link>

            <button
              type="button"
              aria-label="Search"
              aria-expanded={searchOpen}
              aria-controls={searchOpen ? "hdr-search-panel" : undefined}
              onClick={() => togglePanel("search")}
            >
              <Icon name="search" />
            </button>

            <Link
              to="/wishlist"
              className="header-icon-link"
              aria-label={`Wishlist, ${wishlistIds.length} item${wishlistIds.length === 1 ? "" : "s"}`}
            >
              <Icon name="heart" />
              {wishlistIds.length > 0 && (
                <span className="hdr-badge" aria-hidden="true">
                  {wishlistIds.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              aria-label={`Shopping bag, ${cartCount} item${cartCount === 1 ? "" : "s"}`}
              aria-expanded={panel === "bag"}
              onClick={() => togglePanel("bag")}
            >
              <Icon name="bag" />
              {cartCount > 0 && (
                <span className="hdr-badge" aria-hidden="true">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              aria-label={user ? `Account, signed in as ${user.name}` : "Account, sign in"}
              aria-expanded={panel === "account"}
              onClick={() => togglePanel("account")}
            >
              <Icon name="user" />
              {user && <span className="hdr-dot" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {searchOpen && (
          <div id="hdr-search-panel">
            <SearchPanel query={searchQuery} setQuery={setSearchQuery} onClose={closePanel} />
          </div>
        )}
      </header>

      {/* Overlay sits above the header for drawers/modals, below it while
          searching so the search bar itself stays clickable. */}
      {panel && (
        <div
          className={`hdr-overlay${searchOpen ? " hdr-overlay--search" : ""}`}
          onClick={closePanel}
          aria-hidden="true"
        />
      )}

      {panel === "bag" && <BagDrawer items={cartItems} onClose={closePanel} />}

      {panel === "account" && (
        <AccountPanel
          user={user}
          onSignIn={(details) => {
            writeUser(details);
            setUser(readUser());
          }}
          onSignOut={() => {
            writeUser(null);
            setUser(null);
          }}
          onClose={closePanel}
        />
      )}
    </>
  );
}
