import React, { useState } from "react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
  };

  return (
    <section className="section-padding">
      <div className="container">

        <div className="text-center">
          <p className="gold-text">WE WOULD LOVE TO HEAR FROM YOU</p>
          <h1 className="section-title">CONTACT US</h1>
        </div>

        <div className="row mt-5 g-5">

          <div className="col-md-5">
            <h3 className="gold-heading">GET IN TOUCH</h3>

            <p>Have a question? Our team is here to help.</p>

            <p><strong>Email:</strong> support@rareluxe.com</p>
            <p><strong>Phone:</strong> +91 98765 43210</p>
            <p><strong>Location:</strong> India</p>
          </div>

          <div className="col-md-7">
            <form className="contact-form" onSubmit={handleSubmit}>

              <input 
                type="text" 
                className="form-control" 
                placeholder="Your Name" 
                required 
              />

              {/* Email: Sirf name@domain.com format allow karega */}
              <input 
                type="email" 
                className="form-control" 
                placeholder="Your Email (e.g. name@example.com)" 
                pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.com$"
                title="Email format 'name@example.com' hona chahiye aur end mein .com hona zaroori hai"
                required 
              />

              {/* Mobile Number: Sirf 0-9 aur exact 10 digits */}
              <input 
                type="tel" 
                className="form-control" 
                placeholder="Mobile Number (10 digits)" 
                pattern="[0-9]{10}"
                maxLength="10"
                onInput={(e) => {
                  e.target.value = e.target.value.replace(/[^0-9]/g, '');
                }}
                title="Sirf 10 digits ka mobile number (0-9) dalein"
                required 
              />

              <input 
                type="text" 
                className="form-control" 
                placeholder="Subject" 
                required 
              />

              <textarea 
                className="form-control" 
                rows="5" 
                placeholder="Your Message" 
                required 
              />

              <button className="gold-btn" type="submit">
                SEND MESSAGE
              </button>

              {submitted && (
                <p className="gold-text mt-3">
                  Thank you! Your message has been received in this demo.
                </p>
              )}

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;