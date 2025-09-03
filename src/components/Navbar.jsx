import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex justify-between items-center bg-gradient-to-r from-green-800 to-green-950 px-10 py-4 border-b-4 border-purple-600">
      <div className="flex items-center space-x-2">
        <span className="text-white font-bold text-lg"> ⚽BC GAME</span>
      </div>

      {/* Nav Links */}
      <ul className="flex items-center gap-6">
        <li>
          <Link
            to="/home"
            className="text-white text-base hover:text-yellow-400 transition-colors"
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/games"
            className="text-white text-base hover:text-yellow-400 transition-colors"
          >
            Our Games
          </Link>
        </li>

        <li>
          <Link
            to="/aboutus"
            className="text-white text-base hover:text-yellow-400 transition-colors"
          >
            About Us
          </Link>
        </li>
        <li>
          <Link
            to="/PrivacyPolicy"
            className="text-white text-base hover:text-yellow-400 transition-colors"
          >
            FAQs
          </Link>
        </li>

        {/* Contact Button */}
        <li>
          <Link
            to="/contact"
            className="ml-4 bg-white text-green-700 px-4 py-2 rounded-md font-medium hover:bg-yellow-100 transition"
          >
            contact Us
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
