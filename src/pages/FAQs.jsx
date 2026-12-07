import React, { useState } from "react";
import "./FAQs.css";

function FAQs() {
  const [openIndex, setOpenIndex] = useState(0);

  const questions = [
    {
      icon: "♢",
      question: "What is RARE LUXE?",
      answer:
        "RARE LUXE is a premium fashion discovery website featuring selected fashion brands."
    },
    {
      icon: "♧",
      question: "Which brands are available?",
      answer:
        "You can explore U.S. Polo Assn., Ralph Lauren, Louis Philippe, Gucci, Zara and Tommy Hilfiger."
    },
    {
      icon: "✦",
      question: "Which fashion categories are available?",
      answer:
        "Jackets, T-shirts, shirts, denim jeans, trousers and sweatshirts."
    },
    {
      icon: "↻",
      question: "Are the products original?",
      answer:
        "Please visit the respective official brand website to verify and purchase authentic products."
    },
    {
      icon: "♥",
      question: "Can I save my favourite products?",
      answer:
        "Yes, use the heart icon on product cards to add or remove wishlist items during your current session."
    },
    {
      icon: "▣",
      question: "Does RARE LUXE deliver products?",
      answer:
        "RARE LUXE currently acts as a fashion discovery website. Delivery and purchase are handled by the respective retailers."
    }
  ];

  return (
    <section className="faq-page">

      <div className="faq-watermark">RL</div>

      <div className="faq-content">

        {/* HEADING */}

        <div className="faq-heading">
          <p className="faq-subtitle">HELP CENTER</p>

          <h1>
            FREQUENTLY ASKED <span>QUESTIONS</span>
          </h1>

          <p className="faq-description">
            Find quick answers to common questions about our products,
            orders and more.
          </p>

          <div className="faq-divider">
            <span></span>
            ✦
            <span></span>
          </div>
        </div>

        {/* FAQ QUESTIONS */}

        <div className="faq-container">

          {questions.map((item, index) => (

            <div
              className={`faq-item ${
                openIndex === index ? "active" : ""
              }`}
              key={index}
            >

              <button
                className="faq-question"
                onClick={() =>
                  setOpenIndex(openIndex === index ? -1 : index)
                }
                aria-expanded={openIndex === index}
              >

                <span className="faq-icon">
                  {item.icon}
                </span>

                <span className="faq-question-text">
                  {item.question}
                </span>

                <span className="faq-arrow">
                  {openIndex === index ? "⌃" : "⌄"}
                </span>

              </button>

              {openIndex === index && (
                <div className="faq-answer">
                  <p>{item.answer}</p>
                </div>
              )}

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default FAQs;