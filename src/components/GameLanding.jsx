import React from "react";
import "./MainSection.css";
import Frame1 from "./assets/Frame1.png";
// image path

const MainSection = () => {
  return (
    <div className="main-section">
      {/* Left Section */}

      <div className="left-section">
        <h1>One Shot Cricket</h1>
        <p> Real Stadiums. Real Strategy. Real Cricket.</p>
        <p>
          Multiplayer & AI Modes Dynamic weather, pitch conditions, and career
          progression Optimized for mid to high-end Android & iOS devices
        </p>

        <button type="submit">Download Game</button>
      </div>

      {/* Right Section */}
      <div className="right-section">
        <img src={Frame1} alt="Sports Gaming" className="main-image" />
      </div>
    </div>
  );
};

export default MainSection;
