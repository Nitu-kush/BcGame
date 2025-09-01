import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact-section">

      {/* Left Side */}
      <div className="contact-text">
        <h2>Contact Us</h2>
        <h3>Let's Build Your Sports Game Together</h3>
        <p>
          Whether you're a startup, publisher, or sports brand — we can turn
          your idea into a top-performing mobile game.
        </p>
      </div>

      {/* Right Side (Form) */}
      <div className="contact-form">
        <div class="back">
          <input type="text" placeholder="Name" />
          <input type="email" placeholder="Email Address" />
          <input type="number" placeholder="Number" />
        </div>
        <button type="submit">Send Message</button>
      </div>
    </div>
  );
}

export default Contact;
