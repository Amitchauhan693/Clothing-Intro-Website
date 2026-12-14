import React, { useState } from "react";
import Reveal from "../Components/Reveal";
import "./FAQs.css";

const QUESTIONS = [
  {
    icon: "♢",
    question: "What is RARE LUXE?",
    answer:
      "RARE LUXE is a premium fashion discovery website featuring selected fashion brands.",
  },
  {
    icon: "♧",
    question: "Which brands are available?",
    answer:
      "You can explore U.S. Polo Assn., Ralph Lauren, Louis Philippe, Gucci, Zara and Rare Luxe.",
  },
  {
    icon: "✦",
    question: "Which fashion categories are available?",
    answer:
      "Shirts, T-shirts, polo T-shirts, jackets, denim jackets, sweatshirts, hoodies and denim jeans — each shown from front, back, right and left.",
  },
  {
    icon: "↻",
    question: "Are the products original?",
    answer:
      "Please visit the respective official brand website to verify and purchase authentic products.",
  },
  {
    icon: "♥",
    question: "Can I save my favourite products?",
    answer:
      "Yes — use the heart icon on any product card. Your wishlist is saved in this browser (local storage), so it stays here even after you reload the page.",
  },
  {
    icon: "▣",
    question: "Does RARE LUXE deliver products?",
    answer:
      "RARE LUXE currently acts as a fashion discovery website. Delivery and purchase are handled by the respective retailers.",
  },
];

function FAQs() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="faq-page">
      <div className="faq-content">
        <Reveal className="faq-heading">
          <p className="faq-subtitle">HELP CENTER</p>

          <h1>
            FREQUENTLY ASKED <span>QUESTIONS</span>
          </h1>

          <p className="faq-description">
            Find quick answers to common questions about our products,
            orders and more.
          </p>

          <div className="faq-divider" aria-hidden="true">
            <span></span>
            ✦
            <span></span>
          </div>
        </Reveal>

        <div className="faq-container">
          {QUESTIONS.map((item, index) => {
            const isOpen = openIndex === index;
            const btnId = `faq-btn-${index}`;
            const panelId = `faq-panel-${index}`;
            return (
              <Reveal
                as="div"
                delay={index * 60}
                className={`faq-item glass-panel ${isOpen ? "active" : ""}`}
                key={item.question}
              >
                <h2 className="faq-q-heading">
                  <button
                    type="button"
                    id={btnId}
                    className="faq-question"
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                  >
                    <span className="faq-icon" aria-hidden="true">
                      {item.icon}
                    </span>

                    <span className="faq-question-text">{item.question}</span>

                    <span className="faq-arrow" aria-hidden="true">
                      {isOpen ? "⌃" : "⌄"}
                    </span>
                  </button>
                </h2>

                {isOpen && (
                  <div
                    className="faq-answer"
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                  >
                    <p>{item.answer}</p>
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQs;
