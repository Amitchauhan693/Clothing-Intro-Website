import React from "react";

function FAQs() {
  const questions = [
    ["What is RARE LUXE?",
      "RARE LUXE is a premium fashion discovery website featuring selected fashion brands."],

    ["Which brands are available?",
      "You can explore U.S. Polo Assn., Ralph Lauren, Louis Philippe, Gucci, Zara and Tommy Hilfiger."],

    ["Which fashion categories are available?",
      "Jackets, T-shirts, shirts, denim jeans, trousers and sweatshirts."],

    ["Are the products original?",
      "Please visit the respective official brand website to verify and purchase authentic products."],

    ["Can I save my favourite products?",
      "Yes, use the heart icon on product cards to add or remove wishlist items during your current session."],

    ["Does RARE LUXE deliver products?",
      "RARE LUXE currently acts as a fashion discovery website. Delivery and purchase are handled by the respective retailers."]
  ];

  return (
    <section className="section-padding">
      <div className="container">

        <div className="text-center">
          <p className="gold-text">HELP CENTER</p>
          <h1 className="section-title">FREQUENTLY ASKED QUESTIONS</h1>
        </div>

        <div className="faq-container mt-5">

          {questions.map((item, index) => (
            <div className="faq-item" key={index}>
              <h5>{item[0]}</h5>
              <p>{item[1]}</p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default FAQs;