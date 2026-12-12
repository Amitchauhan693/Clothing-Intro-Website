import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Header from "./Components/Header";
import Footer from "./Components/Footer";
import LoginModal from "./Components/LoginModal"; // <-- Make sure path matches where you save LoginModal.jsx

import Home from "./pages/Home";
import Gallery from "./pages/Gallery";
import Brands from "./pages/Brands";
import Products from "./pages/Products";
import About from "./pages/About";
import FAQs from "./pages/FAQs";
import Contact from "./pages/Contact";
import Wishlist from "./pages/Wishlist";

import "./App.css";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <Router>
      <ScrollToTop />

      {/* Pass onOpenLogin prop so Header's Account/Login button can open the popup */}
      <Header onOpenLogin={() => setShowLogin(true)} />

      {/* Login Modal Popup */}
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/brands" element={<Brands />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<About />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route
            path="/login"
            element={<LoginModal onClose={() => window.history.back()} />}
          />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <Footer />
    </Router>
  );
}

export default App;