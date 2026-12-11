import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  ALL_PRODUCTS,
  MUST_HAVE_IDS,
  ICONIC_IDS,
  getProductById,
} from '../data/productsData';
import {
  readWishlist,
  writeWishlist,
  readCart,
  writeCart,
  toggleId,
  fallbackImg,
} from '../utils/store';
import './Header.css';

// Search overlay shows compact cards derived from the central catalog.
const withImage = (p) => (p ? { ...p, image: p.images?.front || '' } : p);
const MUST_HAVES = MUST_HAVE_IDS.map(getProductById).map(withImage).filter(Boolean);
const ICONIC_PIECES = ICONIC_IDS.map(getProductById).map(withImage).filter(Boolean);

const TRENDING_SEARCHES = [
  'Shirt',
  'Polo T-Shirt',
  'Jacket',
  'Hoodie',
  'Gucci',
  'Ralph Lauren',
  'Denim Jeans',
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [wishlistIds, setWishlistIds] = useState(readWishlist());
  const [cartItems, setCartItems] = useState(readCart());
  // Honest demo notices — auth/payment are not connected to a backend,
  // so the UI must never claim an account/order/link was actually created.
  const [cartNotice, setCartNotice] = useState('');
  const [loginNotice, setLoginNotice] = useState('');

  const searchInputRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const menuItems = [
    ['Home', '/'],
    ['Gallery', '/gallery'],
    ['Brands', '/brands'],
    ['Product', '/products'],
    ['About', '/about'],
    ['FAQs', '/faqs'],
    ['Contact', '/contact'],
  ];

  // Scroll effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  // Page badalte hi sab band
  useEffect(() => {
    setMenuOpen(false);
    setLoginOpen(false);
    setSearchOpen(false);
    setCartOpen(false);
  }, [location.pathname, location.search]);

  // Esc dabane par sab band
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setLoginOpen(false);
        setSearchOpen(false);
        setCartOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Lock page scroll while a drawer/overlay is open
  useEffect(() => {
    const anyOpen = menuOpen || loginOpen || searchOpen || cartOpen;
    document.body.style.overflow = anyOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen, loginOpen, searchOpen, cartOpen]);

  // Search open hote hi input focus
  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 100);
    }
  }, [searchOpen]);

  // Wishlist + Cart live sync
  useEffect(() => {
    const updateWish = () => setWishlistIds(readWishlist());
    const updateCart = () => setCartItems(readCart());
    window.addEventListener('rareluxe-wishlist', updateWish);
    window.addEventListener('rareluxe-cart', updateCart);
    window.addEventListener('storage', updateWish);
    window.addEventListener('storage', updateCart);
    return () => {
      window.removeEventListener('rareluxe-wishlist', updateWish);
      window.removeEventListener('rareluxe-cart', updateCart);
      window.removeEventListener('storage', updateWish);
      window.removeEventListener('storage', updateCart);
    };
  }, []);

  // Wishlist page ke "Sign In" button se Login Drawer kholne ke liye
  useEffect(() => {
    const openLogin = () => {
      setMenuOpen(false);
      setSearchOpen(false);
      setCartOpen(false);
      setLoginOpen(true);
    };
    window.addEventListener('rareluxe-open-login', openLogin);
    return () => window.removeEventListener('rareluxe-open-login', openLogin);
  }, []);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + (item.qty || 1), 0),
    [cartItems]
  );

  const totalCartPrice = useMemo(
    () => cartItems.reduce((sum, item) => sum + (item.price || 0) * (item.qty || 1), 0),
    [cartItems]
  );

  const updateCartQty = (id, delta) => {
    const next = cartItems
      .map((item) => (item.id === id ? { ...item, qty: (item.qty || 1) + delta } : item))
      .filter((item) => item.qty > 0);
    writeCart(next);
    setCartItems(next);
  };

  const removeCartItem = (id) => {
    const next = cartItems.filter((item) => item.id !== id);
    writeCart(next);
    setCartItems(next);
  };

  const clearCart = () => {
    writeCart([]);
    setCartItems([]);
  };

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ALL_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const goToProductsSearch = (queryText) => {
    const q = queryText.trim();
    setSearchOpen(false);
    navigate(q ? `/products?q=${encodeURIComponent(q)}` : '/products');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    goToProductsSearch(searchQuery);
  };

  const toggleSearchWish = (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    const next = toggleId(readWishlist(), id);
    writeWishlist(next);
    setWishlistIds(next);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    // No auth backend exists in this project — say so plainly instead of
    // faking a successful sign-in/up.
    setLoginNotice(
      isSignUp
        ? 'Accounts are not connected yet, so no account was created. Your details stay on this device — please contact us to enquire.'
        : 'Sign-in is not connected yet, so you were not signed in. Please contact us and we will be happy to help.'
    );
  };

  const renderSearchCard = (item) => {
    const isLiked = wishlistIds.includes(item.id);
    return (
      <Link
        to={`/products?q=${encodeURIComponent(item.name)}`}
        key={item.id}
        className="lv-search-card"
        onClick={() => setSearchOpen(false)}
      >
        <div className="lv-search-thumb">
          <button
            type="button"
            className={`lv-search-wish ${isLiked ? 'active' : ''}`}
            aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
            onClick={(e) => toggleSearchWish(e, item.id)}
          >
            {isLiked ? '♥' : '♡'}
          </button>
          <img
            src={item.image || item.images?.front}
            alt={item.name}
            width="400"
            height="480"
            loading="lazy"
            decoding="async"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = fallbackImg(item.name);
            }}
          />
          <span className="lv-search-badge">New</span>
        </div>

        <div className="lv-search-info">
          <p className="lv-search-name">{item.name}</p>
          <p className="lv-search-price">₹{item.price.toLocaleString('en-IN')}.00</p>
        </div>
      </Link>
    );
  };

  return (
    <>
      <header
        className={`luxury-header ${isHome ? 'header-home' : ''} ${
          scrolled ? 'header-scrolled' : ''
        } ${searchOpen ? 'header-search-open' : ''}`}
      >

        {/* Left Side */}
        <div className="header-left">
          <button
            type="button"
            className="header-item menu-btn"
            onClick={() => {
              setSearchOpen(false);
              setLoginOpen(false);
              setCartOpen(false);
              setMenuOpen(true);
            }}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-haspopup="dialog"
          >
            <span className="menu-icon">☰</span>
            <span>Menu</span>
          </button>

          <button
            type="button"
            className="header-item search-btn"
            onClick={() => {
              setMenuOpen(false);
              setLoginOpen(false);
              setCartOpen(false);
              setSearchOpen((prev) => !prev);
            }}
            aria-label="Search"
            aria-expanded={searchOpen}
            aria-haspopup="dialog"
          >
            <span className="search-icon">⌕</span>
            <span>Search</span>
          </button>
        </div>

        {/* Center Logo */}
        <Link to="/" className="header-logo">
          RARE LUXE
        </Link>

        {/* Right Side */}
        <div className="header-right">
          <Link to="/contact" className="header-item contact-link">
            Contact Us
          </Link>

          <Link
            to="/wishlist"
            className="header-item header-icon"
            aria-label={`Wishlist${wishlistIds.length ? `, ${wishlistIds.length} item${wishlistIds.length > 1 ? 's' : ''}` : ''}`}
          >
            <span aria-hidden="true">♡</span>
            {wishlistIds.length > 0 && <span className="header-badge" aria-hidden="true">{wishlistIds.length}</span>}
          </Link>

          {/* Shopping Bag / Cart Trigger */}
          <button
            type="button"
            className="header-item header-icon"
            aria-label={`Shopping Bag${totalCartCount ? `, ${totalCartCount} item${totalCartCount > 1 ? 's' : ''}` : ''}`}
            aria-expanded={cartOpen}
            aria-haspopup="dialog"
            onClick={() => {
              setMenuOpen(false);
              setSearchOpen(false);
              setLoginOpen(false);
              setCartNotice('');
              setCartOpen(true);
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {totalCartCount > 0 && <span className="header-badge" aria-hidden="true">{totalCartCount}</span>}
          </button>

          {/* Right Side Last: Profile / Login Drawer */}
          <button
            type="button"
            className="header-item header-icon"
            aria-label="Profile"
            aria-expanded={loginOpen}
            aria-haspopup="dialog"
            onClick={() => {
              setMenuOpen(false);
              setSearchOpen(false);
              setCartOpen(false);
              setLoginNotice('');
              setLoginOpen(true);
            }}
          >
            ♙
          </button>
        </div>

      </header>

      {/* Sidebar Overlay */}
      <div
        className={`sidebar-overlay ${menuOpen ? 'active' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      ></div>

      {/* Sidebar */}
      <div
        className={`luxury-sidebar ${menuOpen ? 'sidebar-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <button
          type="button"
          className="sidebar-close"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
        >
          ✕
        </button>

        <h2>RARE LUXE</h2>

        <nav>
          {menuItems.map(([name, path]) => (
            <NavLink
              key={name}
              to={path}
              end={path === '/'}
              onClick={() => setMenuOpen(false)}
            >
              {name}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* ================= RARE LUXE SEARCH OVERLAY (HEADER KE NEECHE) ================= */}
      <div
        className={`lv-search-overlay ${searchOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        aria-hidden={!searchOpen}
        inert={!searchOpen}
      >
        <div className="lv-search-top">
          <button
            type="button"
            className="lv-search-close"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
          >
            ✕
          </button>
        </div>

        <div className="lv-search-bar-wrap">
          <form className="lv-search-form" onSubmit={handleSearchSubmit}>
            <button type="submit" className="lv-search-icon-btn" aria-label="Submit search">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>

            <input
              ref={searchInputRef}
              type="text"
              className="lv-search-input"
              aria-label="Search products"
              placeholder='Search for "Gucci Jacket"'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            {searchQuery && (
              <button
                type="button"
                className="lv-search-clear-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </form>
        </div>

        <div className="lv-search-trending">
          <span className="lv-search-trending-label">TRENDING SEARCHES</span>
          <div className="lv-search-trending-list">
            {TRENDING_SEARCHES.map((term) => (
              <button
                key={term}
                type="button"
                className={`lv-search-trending-btn ${searchQuery.toLowerCase() === term.toLowerCase() ? 'active' : ''}`}
                onClick={() => setSearchQuery(term)}
              >
                {term}
              </button>
            ))}
          </div>
        </div>

        <div className="lv-search-body">
          {searchQuery.trim() ? (
            <div className="lv-search-section">
              <div className="lv-search-section-head">
                <h3 className="lv-search-section-title">
                  Search Results ({searchResults.length})
                </h3>
                {searchResults.length > 0 && (
                  <button
                    type="button"
                    className="lv-search-viewall"
                    onClick={() => goToProductsSearch(searchQuery)}
                  >
                    View all in Products →
                  </button>
                )}
              </div>

              {searchResults.length > 0 ? (
                <div className="lv-search-grid">
                  {searchResults.slice(0, 8).map(renderSearchCard)}
                </div>
              ) : (
                <p className="lv-search-empty">
                  No pieces found for "{searchQuery}". Try Shirt, Polo T-Shirt, Jacket, Gucci, or Ralph Lauren.
                </p>
              )}
            </div>
          ) : (
            <>
              <div className="lv-search-section">
                <div className="lv-search-section-head">
                  <h3 className="lv-search-section-title">Must-Haves</h3>
                </div>
                <div className="lv-search-grid">
                  {MUST_HAVES.map(renderSearchCard)}
                </div>
              </div>

              <div className="lv-search-section">
                <div className="lv-search-section-head">
                  <h3 className="lv-search-section-title">Iconic Pieces</h3>
                </div>
                <div className="lv-search-grid">
                  {ICONIC_PIECES.map(renderSearchCard)}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ================= CART DRAWER (SHOPPING BAG) ================= */}
      <div
        className={`login-drawer-overlay ${cartOpen ? 'active' : ''}`}
        onClick={() => setCartOpen(false)}
        aria-hidden="true"
      ></div>

      <aside
        className={`login-drawer luxe-cart-drawer ${cartOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        aria-hidden={!cartOpen}
        inert={!cartOpen}
      >
        <div className="login-drawer-header">
          <h2>Shopping Bag ({totalCartCount})</h2>
          <button
            type="button"
            className="login-drawer-close"
            onClick={() => setCartOpen(false)}
            aria-label="Close bag"
          >
            ✕
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="luxe-cart-empty">
            <p>Your shopping bag is currently empty.</p>
            <Link
              to="/products"
              className="login-submit-btn luxe-cart-explore"
              onClick={() => setCartOpen(false)}
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          <div className="luxe-cart-content">
            <div className="luxe-cart-list">
              {cartItems.map((item) => (
                <div className="luxe-cart-item" key={item.id}>
                  <img
                    src={item.image || item.images?.front || fallbackImg(item.name)}
                    alt={item.name}
                    width="78"
                    height="94"
                    loading="lazy"
                    decoding="async"
                    className="luxe-cart-img"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = fallbackImg(item.name);
                    }}
                  />

                  <div className="luxe-cart-details">
                    <span className="luxe-cart-brand">{item.brand}</span>
                    <h4>{item.name}</h4>
                    <p className="luxe-cart-price">
                      ₹{(item.price * (item.qty || 1)).toLocaleString('en-IN')}
                    </p>

                    <div className="luxe-cart-controls">
                      <div className="luxe-qty-box">
                        <button type="button" aria-label={`Decrease quantity of ${item.name}`} onClick={() => updateCartQty(item.id, -1)}>−</button>
                        <span aria-label={`Quantity ${(item.qty || 1)}`}>{item.qty || 1}</span>
                        <button type="button" aria-label={`Increase quantity of ${item.name}`} onClick={() => updateCartQty(item.id, 1)}>+</button>
                      </div>
                      <button
                        type="button"
                        className="luxe-cart-remove"
                        onClick={() => removeCartItem(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="luxe-cart-footer">
              <div className="luxe-cart-total-row">
                <span>Subtotal</span>
                <strong>₹{totalCartPrice.toLocaleString('en-IN')}</strong>
              </div>

              <button
                type="button"
                className="login-submit-btn"
                onClick={() =>
                  // No payment gateway is connected — never claim an order
                  // was placed, and keep the bag intact.
                  setCartNotice(
                    `Checkout is not connected yet, so no order was placed. Your bag (₹${totalCartPrice.toLocaleString('en-IN')}) is saved on this device — contact us to enquire about these pieces.`
                  )
                }
              >
                Proceed to Checkout
              </button>

              {cartNotice && (
                <p className="rl-notice" role="status" aria-live="polite">
                  {cartNotice}{' '}
                  <Link to="/contact" onClick={() => setCartOpen(false)}>
                    Contact us
                  </Link>
                </p>
              )}

              <button
                type="button"
                className="luxe-cart-clear"
                onClick={clearCart}
              >
                Clear Shopping Bag
              </button>
            </div>
          </div>
        )}
      </aside>

      {/* ================= LOGIN DRAWER OVERLAY ================= */}
      <div
        className={`login-drawer-overlay ${loginOpen ? 'active' : ''}`}
        onClick={() => setLoginOpen(false)}
        aria-hidden="true"
      ></div>

      {/* Right Slide-Over Login Drawer */}
      <aside
        className={`login-drawer ${loginOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="My account"
        aria-hidden={!loginOpen}
        inert={!loginOpen}
      >
        <div className="login-drawer-header">
          <h2>My Account</h2>
          <button
            type="button"
            className="login-drawer-close"
            onClick={() => setLoginOpen(false)}
            aria-label="Close login"
          >
            ✕
          </button>
        </div>

        <p className="login-drawer-subtitle">
          {isSignUp ? 'Create an account' : 'I already have an account'}
        </p>

        <button
          type="button"
          className="login-social-btn"
          onClick={() => setLoginNotice('Google sign-in is not connected yet, so nothing was signed in. Please use the form below or contact us.')}
        >
          <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
          </svg>
          <span>Sign in with Google</span>
        </button>

        <button
          type="button"
          className="login-social-btn"
          onClick={() => setLoginNotice('Apple sign-in is not connected yet, so nothing was signed in. Please use the form below or contact us.')}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
          </svg>
          <span>Sign in with Apple</span>
        </button>

        <div className="login-divider">
          <span>OR</span>
        </div>

        <form onSubmit={handleLoginSubmit}>
          <div className="login-required-note">Required Fields*</div>

          {isSignUp && (
            <div className="login-form-group">
              <label htmlFor="rl-name">Full Name*</label>
              <input
                id="rl-name"
                type="text"
                className="login-input"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
          )}

          <div className="login-form-group">
            <label htmlFor="rl-email">Login*</label>
            <input
              id="rl-email"
              type="email"
              className="login-input"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div className="login-form-group">
            <label htmlFor="rl-password">Password*</label>
            <div className="login-password-wrap">
              <input
                id="rl-password"
                type={showPassword ? 'text' : 'password'}
                className="login-input login-input-pass"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
              <button
                type="button"
                className="login-eye-btn"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </button>
            </div>

            {!isSignUp && (
              <Link to="/contact" className="login-inline-link" onClick={() => setLoginOpen(false)}>
                Forgot your password?
              </Link>
            )}
          </div>

          {!isSignUp && (
            <p className="login-onetime-text">
              Or use a one-time login link to Sign In:{' '}
              <button
                type="button"
                className="login-link-btn"
                onClick={() =>
                  setLoginNotice(
                    formData.email
                      ? `One-time login links are not connected yet, so no email was sent to ${formData.email}. Please sign in with your password.`
                      : 'One-time login links are not connected yet. Please sign in with your password.'
                  )
                }
              >
                Email me the link
              </button>
            </p>
          )}

          <button type="submit" className="login-submit-btn">
            {isSignUp ? 'Create Account' : 'Sign In'}
          </button>

          {loginNotice && (
            <p className="rl-notice" role="status" aria-live="polite">
              {loginNotice}
            </p>
          )}
        </form>

        <div className="login-switch-row">
          <span>{isSignUp ? 'Already have an account?' : "Don't have an account?"}</span>
          <button
            type="button"
            className="login-link-btn"
            onClick={() => setIsSignUp(!isSignUp)}
          >
            {isSignUp ? 'Sign In' : 'Create an account'}
          </button>
        </div>
      </aside>
    </>
  );
}

export default Header;