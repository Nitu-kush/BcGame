import React from "react";
import Frame1 from "./assets/Frame1.png"; 

const MainSection = () => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-8 px-12 py-16 bg-gradient-to-br from-green-800 to-green-950">
      {/* Left Section */}
      <div className="flex-1 min-w-[300px]">
        <h1 className="text-white text-4xl font-bold mb-6">One Shot Cricket</h1>

        <p className="text-white text-lg mb-4">
          Real Stadiums. Real Strategy. Real Cricket.
        </p>

        <p className="text-white text-base leading-relaxed mb-6">
          Multiplayer & AI Modes · Dynamic weather, pitch conditions, and career
          progression · Optimized for mid to high-end Android & iOS devices
        </p>

        <button
          type="submit"
          className="bg-gradient-to-r from-green-600 to-green-400 text-black font-semibold px-6 py-3 rounded-md shadow-md hover:scale-105 transition-transform"
        >
          Download Game
        </button>
      </div>

      {/* Right Section */}
      <div className="flex-1 min-w-[300px] flex justify-center">
        <img
          src={Frame1}
          alt="Sports Gaming"
          className="max-w-full h-auto rounded-lg shadow-lg"
        />
      </div>
    </div>
  );
};

export default MainSection;
