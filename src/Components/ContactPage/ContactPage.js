import React from "react";
import './ContactPage.css';

function ContactPage() {
  return (
    <div className="contact-container">
      {/* Hero Section */}
      <section className="contact-hero">
        <h1>Contact Liyo Salon</h1>
        <p>We are here to help you book your next appointment or answer your queries.</p>
      </section>

      {/* Info & Map Section */}
      <section className="contact-info-map">
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p><strong>Address:</strong> 45 Queen’s Street, Colombo, Sri Lanka</p>
          <p><strong>Phone:</strong> +94 71 456 7890</p>
          <p><strong>Email:</strong> info@glowglamour.com</p>

          <h3>Follow Us</h3>
          <div className="social-links">
            <a href="#"><i className="fab fa-facebook-f"></i> Facebook</a>
            <a href="#"><i className="fab fa-instagram"></i> Instagram</a>
            <a href="#"><i className="fab fa-twitter"></i> Twitter</a>
          </div>
        </div>

        <div className="contact-map">
          <iframe
            title="Salon Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15884.07430782277!2d79.8927!3d6.8763549!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae25a5ccb8c421d%3A0xb4f6b8ef7cbd1998!2sNo%2006%20Pagoda%20Rd%2C%20Nugegoda%2010250%2C%20Sri%20Lanka!5e0!3m2!1sen!2slk!4v1696850000000!5m2!1sen!2slk"

            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>

      {/* Contact Form */}
      <section className="contact-form-section">
        <h2>Send Us a Message</h2>
        <form className="contact-form">
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <textarea name="message" placeholder="Your Message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>
    </div>
  );
}

export default ContactPage;
