import React from "react";

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-green-800 to-green-950 text-white text-center py-5 border-t-4 border-white/90">
      {/* Logo */}
      <div className="text-lg font-bold mb-3">⚽BC Game</div>

      {/* Links */}
      <ul className="flex justify-center gap-6 mb-3">
        
        <li>
          <a
            href="#"
            className="text-sm hover:text-yellow-400 transition-colors duration-300"
          >
            Home
          </a>
        </li>
        <li>
          <a
            href="#"
            className="text-sm hover:text-yellow-400 transition-colors duration-300"
          >
            Our Games
          </a>
        </li>
        <li>
          <a
            href="#"
            className="text-sm hover:text-yellow-400 transition-colors duration-300"
          >
            About Us
          </a>
        </li>
        <li>
          <a
            href="#"
            className="text-sm hover:text-yellow-400 transition-colors duration-300"
          >
            FAQs
          </a>
        </li>
        <li>
          <a
            href="#"
            className="text-sm hover:text-yellow-400 transition-colors duration-300"
          >
            Contact Us
          </a>
        </li>
      </ul>

      <p className="text-xs text-gray-300">
        © Rani Games 2024 All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;
