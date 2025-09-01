import React from "react";
import "./MainSection.css";
import sportsImage from "./assets/sports-image.png"; // Replace with your image path

const MainSection = () => {
  return (

    
    <div className="main-section">
      {/* Left Section */}

      <div className="left-section">
        <h1>Software-Driven Sports Gaming Excellence</h1>
        <p>
          We specialize in developing high-performance mobile sports games
          powered by precision code, scalable architecture, and immersive user
          experiences.
        </p>
        <button type="submit">Learn More</button>
      </div>

      {/* Right Section */}
      <div className="right-section">
        <img src={sportsImage} alt="Sports Gaming" className="main-image" />
      </div>
    </div>
  );
};

export default MainSection;
