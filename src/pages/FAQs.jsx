import React from 'react';

function FAQs() {

  const questions = [
    {
      q: "How can I place an order?",
      a: "Visit our products section, select your favourite item and contact us to place your order."
    },
    {
      q: "Do you offer free shipping?",
      a: "Shipping availability and charges depend on your delivery location."
    },
    {
      q: "What is your return policy?",
      a: "Please contact our support team for return and exchange information."
    },
    {
      q: "How can I contact THREADORA?",
      a: "You can contact us through our contact form or social media."
    }
  ];

  return (
    <section className="faq-section section-padding">
      <div className="container">

        <div className="text-center section-heading">
          <span className="section-label">NEED HELP?</span>
          <h2>Frequently Asked Questions</h2>
        </div>

        <div className="accordion mt-5" id="faqAccordion">

          {questions.map((item, index) => (
            <div className="accordion-item mb-3" key={index}>

              <h2 className="accordion-header">
                <button
                  className={`accordion-button ${index !== 0 ? 'collapsed' : ''}`}
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#faq${index}`}
                >
                  {item.q}
                </button>
              </h2>

              <div
                id={`faq${index}`}
                className={`accordion-collapse collapse ${index === 0 ? 'show' : ''}`}
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body">{item.a}</div>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default FAQs;