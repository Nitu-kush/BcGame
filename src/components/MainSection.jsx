import React from "react";
import sportsImage from "./assets/sports-image.png";

const MainSection = () => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-6 px-12 py-12 bg-gradient-to-br from-green-800 to-green-950">
      {/* Left Section */}
      <div className="flex-1 min-w-[300px]">
        <h1 className="text-white text-3xl font-bold mb-6">
          Software-Driven Sports Gaming Excellence
        </h1>
        <p className="text-white text-lg leading-relaxed mb-6">
          We specialize in developing high-performance mobile sports games
          powered by precision code, scalable architecture, and immersive user
          experiences.
        </p>
        <button
          type="submit"
          className="bg-gradient-to-r from-green-700 to-green-500 text-black font-bold px-6 py-3 rounded-md shadow-md hover:scale-105 transition-transform"
        >
          Learn More
        </button>
      </div>

      {/* Right Section */}
      <div className="flex-1 min-w-[300px] flex justify-center">
        <img
          src={sportsImage}
          alt="Sports Gaming"
          className="max-w-full h-auto rounded-lg shadow-lg"
        />
      </div>
    </div>
  );
};

export default MainSection;
