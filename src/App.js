import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";

import Header from "./Components/Header";
import Footer from "./Components/Footer";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Brands from "./Pages/Brands";
import Products from "./Pages/Products";
import Gallery from "./Pages/Gallery";
import FAQs from "./Pages/FAQs";
import Contact from "./Pages/Contact";

import CTA from "./Sections/CTA";

import "./App.css";

// Screen width ke hisab se mobile state detect karne wala hook
export function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= breakpoint : false
  );

  useEffect(() => {
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia(`(max-width: ${breakpoint}px)`);
    const handleChange = () => setIsMobile(mediaQuery.matches);

    handleChange();
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [breakpoint]);

  return isMobile;
}

// Route change hone par page ko top par scroll karne ke liye helper
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

// Galat link par blank page ki jagah ye dikhega
function NotFound() {
  return (
    <section className="section-padding text-center">
      <div className="container">
        <p className="gold-text">ERROR 404</p>
        <h1 className="section-title">PAGE NOT FOUND</h1>
        <Link to="/" className="gold-btn mt-3">
          BACK TO HOME
        </Link>
      </div>
    </section>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Home />
              <CTA />
              <Gallery />
              <Brands />
              <About />
              <FAQs />
              <Contact />
            </>
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/brands" element={<Brands />} />
        <Route path="/products" element={<Products />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/faqs" element={<FAQs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;