import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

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

function App() {
  return (
    <BrowserRouter>

      <Header />

      <Routes>

        <Route
          path="/"
          element={
            <>
              <Home />
              <CTA />
              <About />
              <Brands />
              <Products />
              <Gallery />
              <FAQs />
              <Contact />
            </>
          }
        />
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/brands" element={<Brands />} />
        <Route path="/products" element={<Products />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/faqs" element={<FAQs />} />
        <Route path="/contact" element={<Contact />} />

      </Routes>

      <Footer />

    </BrowserRouter>
    );
}

export default App;