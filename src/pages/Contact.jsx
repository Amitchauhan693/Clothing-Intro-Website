import React from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for contacting THREADORA!");
    e.target.reset();
  };

  return (
    <section className="contact-section section-padding">
      <div className="container">

        <div className="text-center section-heading">
          <span className="section-label">GET IN TOUCH</span>
          <h2>Contact Us</h2>
          <p>We would love to hear from you.</p>
        </div>

        <div className="row mt-5">

          <div className="col-md-5 contact-info">

            <h3>Let's Talk Fashion.</h3>

            <p><FaEnvelope /> hello@threadora.com</p>
            <p><FaPhone /> +91 98765 43210</p>
            <p><FaMapMarkerAlt /> Ahmedabad, Gujarat, India</p>

          </div>

          <div className="col-md-7">

            <form onSubmit={handleSubmit} className="contact-form">

              <input type="text" className="form-control mb-3"
                placeholder="Your Name" required />

              <input type="email" className="form-control mb-3"
                placeholder="Your Email" required />

              <input type="tel" className="form-control mb-3"
                placeholder="Phone Number" />

              <textarea className="form-control mb-3"
                rows="5" placeholder="Your Message" required></textarea>

              <button className="btn btn-dark w-100">
                Send Message
              </button>

            </form>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;