import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  Link,
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";

import "./Header.css";

import { PRODUCTS } from "../data/productsData";

import { supabase } from "../lib/supabaseClient";

import {
  readWishlist,
  readCart,
  writeCart,
  writeUser,
  fallbackImg,
} from "../utils/store";

const inr = (n) =>
  `₹${Number(n || 0).toLocaleString("en-IN")}`;

// Navigation Links

const NAV_LINKS = [
  { label: "Home", to: "/", end: true },
  { label: "Gallery", to: "/gallery" },
  { label: "Brands", to: "/brands" },
  { label: "Products", to: "/products" },
  { label: "About", to: "/about" },
  { label: "FAQs", to: "/faqs" },
];

const lineKey = (item) => item.variantKey || item.id;

// Icons

const ICON_PATHS = {
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),

  heart: (
    <path d="M12 20s-7-4.5-9-9.2C1.8 7.6 3.6 4.5 6.9 4.5c2 0 3.5 1 5.1 3 1.6-2 3.1-3 5.1-3 3.3 0 5.1 3 3.9 6.3C19 15.5 12 20 12 20Z" />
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

// RARE LUXE Brand Logo

function BrandMark({ size = 38 }) {
  return (
    <svg
      className="site-header__mark"
      width={size}
      height={size}
      viewBox="0 0 512 512"
      aria-hidden="true"
      focusable="false"
    >
      <rect
        width="512"
        height="512"
        rx="96"
        fill="#0B1424"
      />

      <rect
        x="26"
        y="26"
        width="460"
        height="460"
        rx="76"
        fill="none"
        stroke="#D4AF69"
        strokeWidth="10"
      />

      <text
        x="196"
        y="326"
        textAnchor="middle"
        fontFamily="Cinzel, Georgia, serif"
        fontSize="228"
        fontWeight="700"
        fill="#D4AF69"
      >
        R
      </text>

      <text
        x="304"
        y="340"
        textAnchor="middle"
        fontFamily="Cinzel, Georgia, serif"
        fontSize="228"
        fontWeight="700"
        fill="#D4AF69"
      >
        L
      </text>
    </svg>
  );
}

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

// ========================================
// SEARCH PANEL
// ========================================

function SearchPanel({ query, setQuery, onClose }) {
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(
      () => inputRef.current?.focus(),
      60
    );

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

    navigate(
      q
        ? `/products?q=${encodeURIComponent(q)}`
        : "/products"
    );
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

        <button
          type="button"
          className="hdr-close"
          onClick={onClose}
          aria-label="Close search"
        >
          <Icon name="close" />
        </button>
      </form>

      {term && (
        <ul className="hdr-search__results">
          {results.length ? (
            results.map((p) => (
              <li key={p.id}>
                <Link
                  to={`/products/${p.id}`}
                  onClick={onClose}
                >
                  <img
                    src={p.images?.front || ""}
                    alt=""
                    width="40"
                    height="50"
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        fallbackImg(p.name);
                    }}
                  />

                  <span className="hdr-search__name">
                    {p.name}
                  </span>

                  <span className="hdr-muted">
                    {inr(p.price)}
                  </span>
                </Link>
              </li>
            ))
          ) : (
            <li className="hdr-empty">
              No pieces found for “{query.trim()}”.
              Try a brand like Gucci or a category
              like Jacket.
            </li>
          )}
        </ul>
      )}
    </div>
  );
}

// ========================================
// SHOPPING BAG DRAWER
// ========================================

function BagDrawer({ items, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  const total = items.reduce(
    (sum, i) =>
      sum + (i.price || 0) * (i.qty || 1),
    0
  );

  const updateQty = (item, delta) => {
    const next = items
      .map((i) =>
        lineKey(i) === lineKey(item)
          ? {
              ...i,
              qty: (i.qty || 1) + delta,
            }
          : i
      )
      .filter((i) => (i.qty ?? 1) >= 1);

    writeCart(next);
  };

  const removeItem = (item) => {
    writeCart(
      items.filter(
        (i) => lineKey(i) !== lineKey(item)
      )
    );
  };

  const mailto = useMemo(() => {
    const lines = items.map(
      (i) =>
        `- ${i.name}${
          i.size ? ` (Size ${i.size}` : ""
        }${
          i.size && i.color ? ", " : ""
        }${
          i.color
            ? `${i.size ? "" : " ("}Colour ${i.color}`
            : ""
        }${
          i.size || i.color ? ")" : ""
        } × ${i.qty || 1} — ${inr(
          (i.price || 0) * (i.qty || 1)
        )}`
    );

    const body = `Hello RARE LUXE,

I would like to enquire about:

${lines.join("\n")}

Total: ${inr(total)}

Thank you.`;

    return `mailto:support@rareluxe.com?subject=${encodeURIComponent(
      "RARE LUXE bag enquiry"
    )}&body=${encodeURIComponent(body)}`;
  }, [items, total]);

  return (
    <aside
      className="hdr-drawer glass-panel"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <div className="hdr-drawer__head">
        <h2>
          Shopping Bag (
          {items.reduce(
            (s, i) => s + (i.qty || 1),
            0
          )}
          )
        </h2>

        <button
          ref={closeRef}
          type="button"
          className="hdr-close"
          onClick={onClose}
          aria-label="Close bag"
        >
          <Icon name="close" />
        </button>
      </div>

      <div className="hdr-drawer__body">
        {items.length === 0 ? (
          <div className="hdr-empty">
            <p>Your shopping bag is empty.</p>

            <Link
              to="/products"
              className="hdr-link"
              onClick={onClose}
            >
              Explore the collection
            </Link>
          </div>
        ) : (
          <ul className="hdr-list">
            {items.map((item) => (
              <li key={lineKey(item)}>
                <img
                  src={
                    item.image ||
                    fallbackImg(item.name)
                  }
                  alt=""
                  width="72"
                  height="90"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      fallbackImg(item.name);
                  }}
                />

                <div className="hdr-list__info">
                  <p className="hdr-list__name">
                    {item.name}
                  </p>

                  {(item.size || item.color) && (
                    <p className="hdr-muted">
                      {[
                        item.size &&
                          `Size ${item.size}`,
                        item.color &&
                          `Colour ${item.color}`,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  )}

                  <p className="hdr-muted">
                    {inr(item.price)}
                  </p>

                  <div
                    className="hdr-qty"
                    role="group"
                    aria-label={`Quantity for ${item.name}`}
                  >
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${item.name}`}
                      onClick={() =>
                        updateQty(item, -1)
                      }
                    >
                      −
                    </button>

                    <span aria-live="polite">
                      {item.qty || 1}
                    </span>

                    <button
                      type="button"
                      aria-label={`Increase quantity of ${item.name}`}
                      onClick={() =>
                        updateQty(item, 1)
                      }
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
            RARE LUXE doesn’t sell directly — this
            opens your email app with your bag
            listed. Purchases are completed with
            the brands’ official retailers.
          </p>
        </div>
      )}
    </aside>
  );
}

// ========================================
// GOOGLE AND APPLE ICONS
// ========================================

function AccountBrandIcon({ brand }) {
  if (brand === "google") {
    return (
      <svg
        width="23"
        height="23"
        viewBox="0 0 48 48"
        aria-hidden="true"
        focusable="false"
      >
        <path
          fill="#4285F4"
          d="M43.61 24.46c0-1.36-.12-2.66-.35-3.92H24v7.42h11a9.4 9.4 0 0 1-4.08 6.17v5.13h6.61c3.87-3.56 6.08-8.79 6.08-14.8Z"
        />

        <path
          fill="#34A853"
          d="M24 44c5.51 0 10.13-1.83 13.51-4.74l-6.59-5.13c-1.83 1.23-4.17 1.96-6.92 1.96-5.32 0-9.83-3.59-11.44-8.41H5.74v5.3A20 20 0 0 0 24 44Z"
        />

        <path
          fill="#FBBC05"
          d="M12.56 27.68a12 12 0 0 1 0-7.36v-5.3H5.74a20 20 0 0 0 0 17.96l6.82-5.3Z"
        />

        <path
          fill="#EA4335"
          d="M24 11.91c3 0 5.69 1.03 7.81 3.05l5.86-5.86A19.22 19.22 0 0 0 24 4 20 20 0 0 0 5.74 15.02l6.82 5.3C14.17 15.5 18.68 11.91 24 11.91Z"
        />
      </svg>
    );
  }

  return (
    <svg
      width="23"
      height="23"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M17.05 12.54c-.02-2.03 1.66-3.02 1.74-3.07-.95-1.39-2.43-1.58-2.95-1.6-1.24-.13-2.44.74-3.07.74-.63 0-1.61-.73-2.65-.71-1.36.02-2.63.81-3.33 2.02-1.44 2.49-.37 6.15 1.02 8.17.69.99 1.5 2.1 2.57 2.06 1.04-.04 1.43-.67 2.69-.67 1.25 0 1.61.67 2.72.64 1.13-.01 1.85-1.01 2.51-1.16 1.11-1.63 1.13-1.64 1.35-2.31-.03-.01-2.36-.9-2.38-3.27ZM15.1 6.56c.57-.69.96-1.64.85-2.6-.82.03-1.81.55-2.4 1.24-.53.61-1 1.58-.87 2.52.91.07 1.85-.46 2.42-1.16Z" />
    </svg>
  );
}

// ========================================
// ACCOUNT PANEL - SUPABASE AUTHENTICATION
// ========================================

function AccountPanel({
  user,
  onSignOut,
  onClose,
  closing,
}) {
  const [showPassword, setShowPassword] =
    useState(false);

  const [message, setMessage] = useState("");

  const [isRegister, setIsRegister] =
    useState(false);

  const [loading, setLoading] = useState(false);

  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const passwordRef = useRef(null);
  const emailRef = useRef(null);
  const nameRef = useRef(null);

  // Focus Management

  useEffect(() => {
    const previousFocus = document.activeElement;

    closeRef.current?.focus({
      preventScroll: true,
    });

    return () => {
      if (
        previousFocus instanceof HTMLElement &&
        previousFocus.isConnected
      ) {
        previousFocus.focus({
          preventScroll: true,
        });
      }
    };
  }, []);

  const trapFocus = (event) => {
    if (event.key !== "Tab") return;

    const controls =
      dialogRef.current?.querySelectorAll(
        "button:not([disabled]), a[href], input:not([disabled])"
      );

    if (!controls?.length) return;

    const first = controls[0];
    const last = controls[controls.length - 1];

    if (
      event.shiftKey &&
      document.activeElement === first
    ) {
      event.preventDefault();
      last.focus();
    } else if (
      !event.shiftKey &&
      document.activeElement === last
    ) {
      event.preventDefault();
      first.focus();
    }
  };

  // Validate Email

  const getEmail = () => {
    const email = emailRef.current?.value.trim();

    if (!email) {
      setMessage("Please enter your email address.");
      emailRef.current?.focus();
      return null;
    }

    if (!emailRef.current.checkValidity()) {
      setMessage("Please enter a valid email address.");
      emailRef.current.reportValidity();
      return null;
    }

    return email;
  };

  // ========================================
  // EMAIL LOGIN AND REGISTRATION
  // ========================================

  const submit = async (event) => {
    event.preventDefault();

    if (loading) return;

    const email = getEmail();

    if (!email) return;

    const password =
      passwordRef.current?.value || "";

    setLoading(true);
    setMessage("");

    try {
      if (isRegister) {
        const fullName =
          nameRef.current?.value.trim() || "";

        if (!fullName) {
          setMessage("Please enter your full name.");
          return;
        }

        if (password.length < 8) {
          setMessage(
            "Password must contain at least 8 characters."
          );
          return;
        }

        const { data, error } =
          await supabase.auth.signUp({
            email,
            password,

            options: {
              data: {
                full_name: fullName,
              },

              emailRedirectTo:
                window.location.origin,
            },
          });

        if (error) throw error;

        setMessage(
          data.session
            ? "Account created successfully!"
            : "Please check your email to verify your account."
        );

        setIsRegister(false);
      } else {
        const { error } =
          await supabase.auth.signInWithPassword({
            email,
            password,
          });

        if (error) throw error;

        setMessage("Login successful!");
      }
    } catch (error) {
      setMessage(
        error.message || "Authentication failed."
      );
    } finally {
      if (passwordRef.current) {
        passwordRef.current.value = "";
      }

      setShowPassword(false);
      setLoading(false);
    }
  };

  // ========================================
  // GOOGLE LOGIN
  // ========================================

  const handleGoogleLogin = async () => {
    if (loading) return;

    setLoading(true);
    setMessage("");

    try {
      const { error } =
        await supabase.auth.signInWithOAuth({
          provider: "google",

          options: {
            redirectTo: window.location.origin,

            queryParams: {
              prompt: "select_account",
            },
          },
        });

      if (error) throw error;
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  // ========================================
  // FORGOT PASSWORD
  // ========================================

  const handleForgotPassword = async () => {
    if (loading) return;

    const email = getEmail();

    if (!email) return;

    setLoading(true);
    setMessage("");

    try {
      const { error } =
        await supabase.auth.resetPasswordForEmail(
          email,
          {
            redirectTo:
              `${window.location.origin}/reset-password`,
          }
        );

      if (error) throw error;

      setMessage(
        "If your account exists, check your email for the reset link."
      );
    } catch (error) {
      setMessage(
        error.message ||
          "Unable to send password reset email."
      );
    } finally {
      setLoading(false);
    }
  };

  // ========================================
  // ONE-TIME LOGIN / MAGIC LINK
  // ========================================

  const handleMagicLink = async () => {
    if (loading) return;

    const email = getEmail();

    if (!email) return;

    setLoading(true);
    setMessage("");

    try {
      const { error } =
        await supabase.auth.signInWithOtp({
          email,

          options: {
            shouldCreateUser: false,

            emailRedirectTo:
              window.location.origin,
          },
        });

      if (error) throw error;

      setMessage(
        "Login link sent successfully. Please check your email."
      );
    } catch (error) {
      setMessage(
        error.message ||
          "Unable to send the login link."
      );
    } finally {
      setLoading(false);
    }
  };

  // Apple Login - Not Configured

  const handleAppleLogin = () => {
    setMessage(
      "Apple sign-in is not configured yet."
    );
  };

  // Sign Out

  const handleSignOut = async () => {
    if (loading) return;

    setLoading(true);
    setMessage("");

    try {
      await onSignOut();
      onClose();
    } catch (error) {
      setMessage(
        error.message || "Sign out failed."
      );
    } finally {
      setLoading(false);
    }
  };

  // ========================================
  // ACCOUNT PANEL DESIGN
  // ========================================

  return (
    <aside
      ref={dialogRef}
      className={`hdr-account${
        closing ? " hdr-account--closing" : ""
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="hdr-account-title"
      onKeyDown={trapFocus}
    >
      <div className="hdr-account__inner">
        <div className="hdr-account__brand">
          <BrandMark size={44} />

          <span className="hdr-account__brand-word">
            RARE LUXE
          </span>
        </div>

        <div className="hdr-account__head">
          <h2 id="hdr-account-title">
            My Account
          </h2>

          <button
            ref={closeRef}
            type="button"
            className="hdr-account__close"
            onClick={onClose}
            aria-label="Close account panel"
          >
            <Icon name="close" size={22} />
          </button>
        </div>

        {user ? (
          <div className="hdr-profile">
            <h2>Hi, {user.name}</h2>

            <p className="hdr-muted">
              {user.email}
            </p>

            <nav
              className="hdr-profile__nav"
              aria-label="Account"
            >
              <Link
                to="/wishlist"
                className="hdr-link"
                onClick={onClose}
              >
                My Wishlist
              </Link>

              <Link
                to="/products"
                className="hdr-link"
                onClick={onClose}
              >
                Continue Shopping
              </Link>
            </nav>

            <button
              type="button"
              className="hdr-account__submit"
              onClick={handleSignOut}
              disabled={loading}
            >
              {loading
                ? "Please wait..."
                : "Sign out"}
            </button>

            {message && (
              <p
                className="hdr-account__message"
                role="status"
              >
                {message}
              </p>
            )}
          </div>
        ) : (
          <>
            <h3 className="hdr-account__subtitle">
              {isRegister
                ? "Create your account"
                : "I already have an account"}
            </h3>

            <div className="hdr-account__socials">
              <button
                type="button"
                className="hdr-account__social"
                onClick={handleGoogleLogin}
                disabled={loading}
              >
                <AccountBrandIcon brand="google" />

                <span>Sign in with Google</span>
              </button>

              <button
                type="button"
                className="hdr-account__social"
                onClick={handleAppleLogin}
                disabled={loading}
              >
                <AccountBrandIcon brand="apple" />

                <span>Sign in with Apple</span>
              </button>
            </div>

            <div className="hdr-account__divider">
              <span>OR</span>
            </div>

            <form
              className="hdr-account__form"
              onSubmit={submit}
            >
              <p className="hdr-account__required">
                Required Fields*
              </p>

              {/* Full Name - Registration */}

              {isRegister && (
                <div className="hdr-account__field">
                  <label htmlFor="hdr-account-name">
                    Full Name*
                  </label>

                  <input
                    ref={nameRef}
                    id="hdr-account-name"
                    type="text"
                    autoComplete="name"
                    maxLength={100}
                    required
                  />
                </div>
              )}

              {/* Email */}

              <div className="hdr-account__field">
                <label htmlFor="hdr-account-email">
                  {isRegister
                    ? "Email*"
                    : "Login*"}
                </label>

                <input
                  ref={emailRef}
                  id="hdr-account-email"
                  type="email"
                  autoComplete="username"
                  required
                />
              </div>

              {/* Password */}

              <div className="hdr-account__field hdr-account__field--password">
                <label htmlFor="hdr-account-password">
                  Password*
                </label>

                <div className="hdr-account__password">
                  <input
                    ref={passwordRef}
                    id="hdr-account-password"
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    autoComplete={
                      isRegister
                        ? "new-password"
                        : "current-password"
                    }
                    minLength={
                      isRegister ? 8 : undefined
                    }
                    required
                  />

                  <button
                    type="button"
                    className="hdr-account__eye"
                    onClick={() =>
                      setShowPassword(
                        (visible) => !visible
                      )
                    }
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                    aria-pressed={showPassword}
                  >
                    <svg
                      width="19"
                      height="19"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {showPassword ? (
                        <>
                          <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" />

                          <circle
                            cx="12"
                            cy="12"
                            r="3"
                          />
                        </>
                      ) : (
                        <>
                          <path d="m3 3 18 18M10.6 6.1A10 10 0 0 1 12 6c6.5 0 10 6 10 6a13 13 0 0 1-3 3.4M6.2 7.5A15 15 0 0 0 2 12s3.5 6 10 6a11 11 0 0 0 4.1-.8M10 10a2.8 2.8 0 0 0 4 4" />
                        </>
                      )}
                    </svg>
                  </button>
                </div>
              </div>

              {/* Forgot Password */}

              {!isRegister && (
                <>
                  <button
                    type="button"
                    className="hdr-account__link hdr-account__forgot"
                    onClick={handleForgotPassword}
                    disabled={loading}
                  >
                    Forgot your password?
                  </button>

                  {/* One-Time Login Link */}

                  <p className="hdr-account__magic">
                    Or use a one-time login link to
                    Sign In:{" "}

                    <button
                      type="button"
                      className="hdr-account__link"
                      onClick={handleMagicLink}
                      disabled={loading}
                    >
                      Email me the link
                    </button>
                  </p>
                </>
              )}

              {/* Login / Register Button */}

              <button
                type="submit"
                className="hdr-account__submit"
                disabled={loading}
              >
                {loading
                  ? "Please wait..."
                  : isRegister
                  ? "Create Account"
                  : "Sign In"}
              </button>

              {/* Registration Toggle */}

              <p className="hdr-account__magic">
                {isRegister
                  ? "Already have an account? "
                  : "Don't have an account? "}

                <button
                  type="button"
                  className="hdr-account__link"
                  disabled={loading}
                  onClick={() => {
                    setIsRegister(
                      (previous) => !previous
                    );

                    setMessage("");
                    setShowPassword(false);

                    if (passwordRef.current) {
                      passwordRef.current.value =
                        "";
                    }
                  }}
                >
                  {isRegister
                    ? "Sign In"
                    : "Create Account"}
                </button>
              </p>

              {/* Success / Error Message */}

              {message && (
                <p
                  className="hdr-account__message"
                  role="status"
                  aria-live="polite"
                >
                  {message}
                </p>
              )}
            </form>
          </>
        )}
      </div>
    </aside>
  );
}

// ========================================
// MAIN HEADER COMPONENT
// ========================================

export default function Header() {
  const location = useLocation();

  const isHome = location.pathname === "/";

  const [scrolled, setScrolled] = useState(false);

  const [panel, setPanel] = useState(null);

  const [accountClosing, setAccountClosing] =
    useState(false);

  const [searchQuery, setSearchQuery] =
    useState("");

  const [wishlistIds, setWishlistIds] = useState(
    () => readWishlist()
  );

  const [cartItems, setCartItems] = useState(
    () => readCart()
  );

  const [user, setUser] = useState(null);

  const prevPathname = useRef(location.pathname);

  // ========================================
  // SUPABASE USER SESSION
  // ========================================

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (event, session) => {
        const authUser = session?.user;

        const profile = authUser
          ? {
              id: authUser.id,

              name:
                authUser.user_metadata?.full_name ||
                authUser.user_metadata?.name ||
                authUser.email?.split("@")[0] ||
                "Customer",

              email: authUser.email || "",

              avatar:
                authUser.user_metadata?.avatar_url ||
                authUser.user_metadata?.picture ||
                "",
            }
          : null;

        setUser(profile);

        // Keep existing wishlist display compatible.
        // Authentication is controlled by Supabase.

        writeUser(profile);
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // ========================================
  // SUPABASE LOGOUT
  // ========================================

  const signOut = async () => {
    const { error } =
      await supabase.auth.signOut();

    if (error) throw error;

    writeUser(null);
    setUser(null);
  };

  // Close Header Panel

  const closePanel = useCallback(() => {
    if (
      panel === "account" &&
      !window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      setAccountClosing(true);
    } else {
      setPanel(null);
    }
  }, [panel]);

  // Toggle Header Panel

  const togglePanel = (name) => {
    if (panel === name) {
      closePanel();
    } else {
      setAccountClosing(false);
      setPanel(name);
    }
  };

  // Account Closing Animation

  useEffect(() => {
    if (!accountClosing) return undefined;

    if (panel !== "account") {
      setAccountClosing(false);
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setPanel(null);
      setAccountClosing(false);
    }, 260);

    return () => window.clearTimeout(timer);
  }, [accountClosing, panel]);

  // Header Scroll Effect

  useEffect(() => {
    if (!isHome) {
      setScrolled(false);
      return undefined;
    }

    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    onScroll();

    window.addEventListener(
      "scroll",
      onScroll,
      { passive: true }
    );

    return () => {
      window.removeEventListener(
        "scroll",
        onScroll
      );
    };
  }, [isHome]);

  // Wishlist and Cart Synchronization

  useEffect(() => {
    const syncWishlist = () =>
      setWishlistIds(readWishlist());

    const syncCart = () =>
      setCartItems(readCart());

    window.addEventListener(
      "rareluxe-wishlist",
      syncWishlist
    );

    window.addEventListener(
      "rareluxe-cart",
      syncCart
    );

    window.addEventListener(
      "storage",
      syncWishlist
    );

    window.addEventListener(
      "storage",
      syncCart
    );

    return () => {
      window.removeEventListener(
        "rareluxe-wishlist",
        syncWishlist
      );

      window.removeEventListener(
        "rareluxe-cart",
        syncCart
      );

      window.removeEventListener(
        "storage",
        syncWishlist
      );

      window.removeEventListener(
        "storage",
        syncCart
      );
    };
  }, []);

  // Open Account From Wishlist

  useEffect(() => {
    const openAccount = () => {
      setAccountClosing(false);
      setPanel("account");
    };

    window.addEventListener(
      "rareluxe-open-login",
      openAccount
    );

    return () => {
      window.removeEventListener(
        "rareluxe-open-login",
        openAccount
      );
    };
  }, []);

  // Close Panels on Route Change

  useEffect(() => {
    const prev = prevPathname.current;

    prevPathname.current =
      location.pathname;

    if (
      prev === "/login" &&
      location.pathname === "/"
    ) {
      return;
    }

    setPanel(null);
  }, [location.pathname]);

  // Escape Key and Scroll Lock

  useEffect(() => {
    if (!panel) return undefined;

    const onKey = (e) => {
      if (e.key === "Escape") {
        closePanel();
      }
    };

    document.addEventListener(
      "keydown",
      onKey
    );

    const prevOverflow =
      document.body.style.overflow;

    if (panel !== "search") {
      document.body.style.overflow =
        "hidden";
    }

    return () => {
      document.removeEventListener(
        "keydown",
        onKey
      );

      document.body.style.overflow =
        prevOverflow;
    };
  }, [panel, closePanel]);

  const cartCount = cartItems.reduce(
    (sum, i) => sum + (i.qty || 1),
    0
  );

  const searchOpen = panel === "search";

  // ========================================
  // MAIN HEADER DESIGN
  // ========================================

  return (
    <>
      <header
        className={[
          "site-header",

          isHome
            ? "site-header--home"
            : "site-header--inner",

          scrolled || searchOpen
            ? "is-scrolled"
            : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <div className="site-header__inner">
          <Link
            to="/"
            className="site-header__logo"
            aria-label="RARE LUXE home"
          >
            RARE LUXE
          </Link>

          {/* Navigation */}

          <nav
            className="site-header__nav"
            aria-label="Main"
          >
            <ul>
              {NAV_LINKS.map(
                ({ label, to, end }) => (
                  <li key={to}>
                    <NavLink
                      to={to}
                      end={end}
                      className={({ isActive }) =>
                        isActive
                          ? "is-active"
                          : ""
                      }
                    >
                      {label}
                    </NavLink>
                  </li>
                )
              )}
            </ul>
          </nav>

          {/* Header Actions */}

          <div className="site-header__actions">
            <Link
              to="/contact"
              className="site-header__contact"
            >
              Contact Us
            </Link>

            {/* Search */}

            <button
              type="button"
              aria-label="Search"
              aria-expanded={searchOpen}
              aria-controls={
                searchOpen
                  ? "hdr-search-panel"
                  : undefined
              }
              onClick={() =>
                togglePanel("search")
              }
            >
              <Icon name="search" />
            </button>

            {/* Wishlist */}

            <Link
              to="/wishlist"
              className="header-icon-link"
              aria-label={`Wishlist, ${
                wishlistIds.length
              } item${
                wishlistIds.length === 1
                  ? ""
                  : "s"
              }`}
            >
              <Icon name="heart" />

              {wishlistIds.length > 0 && (
                <span
                  className="hdr-badge"
                  aria-hidden="true"
                >
                  {wishlistIds.length}
                </span>
              )}
            </Link>

            {/* Shopping Bag */}

            <button
              type="button"
              aria-label={`Shopping bag, ${
                cartCount
              } item${
                cartCount === 1 ? "" : "s"
              }`}
              aria-expanded={panel === "bag"}
              onClick={() =>
                togglePanel("bag")
              }
            >
              <Icon name="bag" />

              {cartCount > 0 && (
                <span
                  className="hdr-badge"
                  aria-hidden="true"
                >
                  {cartCount}
                </span>
              )}
            </button>

            {/* My Account */}

            <button
              type="button"
              aria-label={
                user
                  ? `Account, signed in as ${user.name}`
                  : "Account, sign in"
              }
              aria-expanded={
                panel === "account"
              }
              onClick={() =>
                togglePanel("account")
              }
            >
              <Icon name="user" />

              {user && (
                <span
                  className="hdr-dot"
                  aria-hidden="true"
                />
              )}
            </button>
          </div>
        </div>

        {/* Search Dropdown */}

        {searchOpen && (
          <div id="hdr-search-panel">
            <SearchPanel
              query={searchQuery}
              setQuery={setSearchQuery}
              onClose={closePanel}
            />
          </div>
        )}
      </header>

      {/* Header Overlay */}

      {panel && (
        <div
          className={`hdr-overlay${
            searchOpen
              ? " hdr-overlay--search"
              : ""
          }${
            panel === "account"
              ? " hdr-overlay--account"
              : ""
          }${
            panel === "account" &&
            accountClosing
              ? " hdr-overlay--account-closing"
              : ""
          }`}
          onClick={closePanel}
          aria-hidden="true"
        />
      )}

      {/* Shopping Bag */}

      {panel === "bag" && (
        <BagDrawer
          items={cartItems}
          onClose={closePanel}
        />
      )}

      {/* Account Panel */}

      {panel === "account" && (
        <AccountPanel
          user={user}
          closing={accountClosing}
          onSignOut={signOut}
          onClose={closePanel}
        />
      )}
    </>
  );
}