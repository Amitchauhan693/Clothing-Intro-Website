import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useGoogleLogin } from '@react-oauth/google';
import './Header.css';

const WL_KEY = 'rareluxe_wishlist';
const CART_KEY = 'rareluxe_cart';
const USER_KEY = 'rareluxe_user';

const readWishlist = () => {
  try {
    return JSON.parse(localStorage.getItem(WL_KEY) || '[]');
  } catch {
    return [];
  }
};

const writeWishlist = (ids) => {
  try {
    localStorage.setItem(WL_KEY, JSON.stringify(ids));
    window.dispatchEvent(new Event('rareluxe-wishlist'));
  } catch {
    /* ignore */
  }
};

const readCart = () => {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  } catch {
    return [];
  }
};

const writeCart = (items) => {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event('rareluxe-cart'));
  } catch {
    /* ignore */
  }
};

const BASE_PRICE = {
  Shirt: 2499,
  'T-Shirt': 1499,
  'Polo T-Shirt': 1799,
  Jacket: 3999,
  'Denim Jacket': 3499,
  Hoodie: 2999,
  Sweatshirt: 2799,
  'Denim Jeans': 2999,
};

const BRANDS = [
  ['U.S. POLO ASSN.', 1],
  ['RALPH LAUREN', 1.7],
  ['LOUIS PHILIPPE', 1.2],
  ['GUCCI', 3],
  ['ZARA', 1.1],
  ['TOMMY HILFIGER', 1.4],
];

const slugify = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const ALL_PRODUCTS = BRANDS.flatMap(([brand, factor]) =>
  Object.keys(BASE_PRICE).map((category) => {
    const base = `/products/${slugify(brand)}/${slugify(category)}`;
    return {
      id: `${slugify(brand)}-${slugify(category)}`,
      brand,
      category,
      name: `${brand} ${category}`,
      price: Math.round((BASE_PRICE[category] * factor) / 100) * 100,
      image: `${base}/front.jpg`,
    };
  })
);

const MUST_HAVES = [
  'gucci-jacket',
  'ralph-lauren-shirt',
  'zara-denim-jacket',
  'louis-philippe-polo-t-shirt',
  'tommy-hilfiger-hoodie',
  'u-s-polo-assn-t-shirt',
].map((id) => ALL_PRODUCTS.find((p) => p.id === id)).filter(Boolean);

const ICONIC_PIECES = [
  'ralph-lauren-polo-t-shirt',
  'gucci-hoodie',
  'louis-philippe-shirt',
  'tommy-hilfiger-jacket',
  'zara-denim-jeans',
  'gucci-sweatshirt',
].map((id) => ALL_PRODUCTS.find((p) => p.id === id)).filter(Boolean);

const TRENDING_SEARCHES = [
  'Shirt',
  'Polo T-Shirt',
  'Jacket',
  'Hoodie',
  'Gucci',
  'Ralph Lauren',
  'Denim Jeans',
];

const fallbackImg = (name) =>
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="480" viewBox="0 0 400 480">
      <rect width="400" height="480" fill="#0d1b2c"/>
      <rect x="16" y="16" width="368" height="448" fill="none" stroke="#d4b878" stroke-opacity="0.35" stroke-width="1"/>
      <text x="200" y="245" fill="#d4b878" font-family="Arial,sans-serif" font-size="14" text-anchor="middle">${name.replace(/&/g, '&amp;')}</text>
    </svg>`
  );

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

  const searchInputRef = useRef(null);
  const appleInitializedRef = useRef(false);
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

  // Apple SDK Initialize
  const initAppleAuth = () => {
    if (window.AppleID && !appleInitializedRef.current) {
      window.AppleID.auth.init({
        clientId: 'com.yourapp.serviceid', // <-- Replace with your Apple Services ID
        scope: 'name email',
        redirectURI: 'https://yourdomain.com/auth/apple/callback', // <-- Replace with HTTPS callback URL
        state: 'origin:web',
        nonce: 'rareluxe_nonce',
        usePopup: true,
      });
      appleInitializedRef.current = true;
    }
  };

  useEffect(() => {
    initAppleAuth();
  }, []);

  // 1. Sign in with Google Handler
  const handleGoogleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
          headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
        });
        const user = await res.json();
        localStorage.setItem(USER_KEY, JSON.stringify({ provider: 'google', ...user }));
        alert(`Signed in with Google as ${user.name || user.email}`);
        setLoginOpen(false);
      } catch (err) {
        console.error('Google Sign-In Error:', err);
        alert('Google Sign-In failed. Please try again.');
      }
    },
    onError: (err) => {
      console.error('Google Sign-In Error:', err);
      alert('Google Sign-In cancelled or failed.');
    },
  });

  // 2. Sign in with Apple Handler
  const handleAppleLogin = async () => {
    try {
      initAppleAuth();
      if (!window.AppleID) {
        alert('Apple Sign-In SDK is not loaded yet.');
        return;
      }
      const data = await window.AppleID.auth.signIn();
      console.log('Apple Sign-In Data:', data);
      localStorage.setItem(USER_KEY, JSON.stringify({ provider: 'apple', ...data }));
      alert('Signed in with Apple successfully!');
      setLoginOpen(false);
    } catch (err) {
      console.error('Apple Sign-In Error:', err);
      alert('Apple Sign-In cancelled or failed.');
    }
  };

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
    const current = readWishlist();
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    writeWishlist(next);
    setWishlistIds(next);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (isSignUp) {
      alert(`Account created for ${formData.name} (${formData.email})`);
    } else {
      alert(`Signed in as ${formData.email}`);
    }
    setLoginOpen(false);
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
            src={item.image}
            alt={item.name}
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

          <Link to="/wishlist" className="header-item header-icon" aria-label="Wishlist">
            ♡
            {wishlistIds.length > 0 && <span className="header-badge">{wishlistIds.length}</span>}
          </Link>

          {/* Shopping Bag / Cart Trigger */}
          <button
            type="button"
            className="header-item header-icon"
            aria-label="Shopping Bag"
            onClick={() => {
              setMenuOpen(false);
              setSearchOpen(false);
              setLoginOpen(false);
              setCartOpen(true);
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {totalCartCount > 0 && <span className="header-badge">{totalCartCount}</span>}
          </button>

          {/* Right Side Last: Profile / Login Drawer */}
          <button
            type="button"
            className="header-item header-icon"
            aria-label="Profile"
            onClick={() => {
              setMenuOpen(false);
              setSearchOpen(false);
              setCartOpen(false);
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
      ></div>

      {/* Sidebar */}
      <div className={`luxury-sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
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
        aria-hidden={!searchOpen}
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
      ></div>

      <aside className={`login-drawer luxe-cart-drawer ${cartOpen ? 'open' : ''}`} aria-hidden={!cartOpen}>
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
                    src={item.image || fallbackImg(item.name)}
                    alt={item.name}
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
                        <button type="button" onClick={() => updateCartQty(item.id, -1)}>−</button>
                        <span>{item.qty || 1}</span>
                        <button type="button" onClick={() => updateCartQty(item.id, 1)}>+</button>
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
                onClick={() => {
                  alert(`Order placed! Total: ₹${totalCartPrice.toLocaleString('en-IN')}`);
                  clearCart();
                  setCartOpen(false);
                }}
              >
                Proceed to Checkout
              </button>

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
      ></div>

      {/* Right Slide-Over Login Drawer */}
      <aside className={`login-drawer ${loginOpen ? 'open' : ''}`} aria-hidden={!loginOpen}>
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

        {/* Sign in with Google */}
        <button
          type="button"
          className="login-social-btn"
          onClick={() => handleGoogleLogin()}
        >
          <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
            <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
          </svg>
          <span>Sign in with Google</span>
        </button>

        {/* Sign in with Apple */}
        <button
          type="button"
          className="login-social-btn"
          onClick={handleAppleLogin}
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
                onClick={() => alert('One-time login link sent to your email!')}
              >
                Email me the link
              </button>
            </p>
          )}

          <button type="submit" className="login-submit-btn">
            {isSignUp ? 'Create Account' : 'Sign In'}
          </button>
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