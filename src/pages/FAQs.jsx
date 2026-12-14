import React, { useState } from "react";
import Reveal from "../Components/Reveal";
import { QUESTIONS } from "../data/faqsData";
import "./FAQs.css";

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
