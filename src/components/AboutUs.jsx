import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

function AboutUs() {
  return (
    <div>
      <div className="bg-gradient-to-br from-green-800 to-green-950  flex flex-col items-center px-8 py-12 text-white">
        <h1 className="text-4xl font-bold mb-8 text-center">About Us</h1>

        <div className="max-w-3xl mx-auto space-y-6 text-left">
          <p>Welcome to BC Game!</p>

          <p>
            At RamjiPlay, we are passionate about delivering a fun, engaging,
            and safe online gaming experience for users of all ages. Our goal is
            to provide a wide variety of high-quality games that entertain,
            challenge, and inspire creativity.
          </p>

          <p>
            We believe in continuously improving our platform by adding new
            features and games regularly, ensuring that our users always have
            something fresh and exciting to explore. Our team is committed to
            maintaining a user-friendly interface that makes it easy for
            everyone to enjoy their favorite games effortlessly.
          </p>

          <p>
            Customer satisfaction and data privacy are at the core of everything
            we do. We strive to create a secure environment where you can play
            confidently.
          </p>
          <p>
            Thank you for choosing RamjiPlay as your go-to destination for
            online gaming fun. We're excited to have you with us on this
            journey!
          </p>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
