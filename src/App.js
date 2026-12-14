import React, { Suspense, lazy, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  useNavigate,
} from "react-router-dom";

import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Home from "./pages/Home";
import { getProductById } from "./data/productsData";

// Route-level code splitting: only the homepage ships in the first bundle.
const Gallery = lazy(() => import("./pages/Gallery"));
const Brands = lazy(() => import("./pages/Brands"));
const Products = lazy(() => import("./pages/Products"));
const About = lazy(() => import("./pages/About"));
const FAQs = lazy(() => import("./pages/FAQs"));
const Contact = lazy(() => import("./pages/Contact"));
const Wishlist = lazy(() => import("./pages/Wishlist"));
const NotFound = lazy(() => import("./pages/NotFound"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const PAGE_META = {
  "/": [
    "RARE LUXE | Luxury Fashion Collections",
    "Discover premium fashion collections from iconic brands including Gucci, Ralph Lauren, Louis Philippe, Zara and U.S. Polo Assn. at RARE LUXE.",
  ],
  "/gallery": [
    "Gallery | RARE LUXE",
    "A curated luxury editorial gallery of timeless tailoring, modern icons and fine details from RARE LUXE.",
  ],
  "/brands": [
    "Brands | RARE LUXE",
    "Explore RARE LUXE's iconic fashion houses: Gucci, Ralph Lauren, Louis Philippe, Zara, U.S. Polo Assn. and Rare Luxe.",
  ],
  "/products": [
    "Products | RARE LUXE",
    "Shop shirts, polo t-shirts, jackets, hoodies, sweatshirts and denim from the world's iconic fashion houses.",
  ],
  "/about": [
    "About | RARE LUXE",
    "RARE LUXE is a premium fashion discovery destination curating timeless luxury labels and refined everyday pieces.",
  ],
  "/faqs": [
    "FAQs | RARE LUXE",
    "Answers about RARE LUXE brands, categories, wishlist and how purchasing works.",
  ],
  "/contact": [
    "Contact | RARE LUXE",
    "Get in touch with the RARE LUXE team in Vadodara, Gujarat, India.",
  ],
  "/wishlist": [
    "My Wishlist | RARE LUXE",
    "Your saved luxury pieces at RARE LUXE, kept in your browser.",
  ],
};

function RouteEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    let meta = PAGE_META[pathname];
    if (!meta && pathname.startsWith("/products/")) {
      // Product detail pages: title them after the piece, not "Not Found".
      const product = getProductById(pathname.slice("/products/".length));
      meta = product
        ? [
            `${product.name} | RARE LUXE`,
            `${product.name} — ${product.category} from ${product.brand}, shown in front, back, right and left views at RARE LUXE.`,
          ]
        : undefined;
    }
    const [title, description] =
      meta || ["Page Not Found | RARE LUXE", "This page could not be found at RARE LUXE."];
    document.title = title;
    const metaEl = document.querySelector('meta[name="description"]');
    if (metaEl) metaEl.setAttribute("content", description);
  }, [pathname]);

  return null;
}

// The main branch exposed a /login route that opened a modal. The
// optimized UI folds login into the header drawer instead, so /login
// redirects home and opens that drawer — the route keeps working
// without requiring any (placeholder) OAuth credentials.
function LoginRedirect() {
  const navigate = useNavigate();
  useEffect(() => {
    navigate("/", { replace: true });
    window.dispatchEvent(new Event("rareluxe-open-login"));
  }, [navigate]);
  return null;
}

function PageShell() {
  const { pathname } = useLocation();
  return (
    <div key={pathname} className="page-enter">
      <Suspense
        fallback={
          <div className="page-loading" role="status" aria-label="Loading page">
            <span className="page-loading-dot" aria-hidden="true" />
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/brands" element={<Brands />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<About />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/login" element={<LoginRedirect />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </div>
  );
}

function App() {
  return (
    <Router>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <RouteEffects />
      <Header />
      <main id="main-content">
        <PageShell />
      </main>
      <Footer />
    </Router>
  );
}

export default App;
