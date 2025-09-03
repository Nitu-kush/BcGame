import React from "react";
import sportsImage from "./assets/sports-image.png";
import Frame1 from "./assets/Frame1.png"; // image path

const MainSection = () => {
  return (
    <div className="flex flex-col gap-12 bg-gradient-to-br from-green-800 to-green-950 ">
      {/* First Section */}
      <div className="flex flex-wrap items-center justify-between gap-6 px-12 py-12">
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
      <hr class="border-t-5 border-purple-800" />

      {/* Second Section */}
      <div className="flex flex-wrap items-center justify-between gap-8 px-12 py-16">
        <div className="flex-1 min-w-[300px]">
          <h1 className="text-white text-4xl font-bold mb-6">
            One Shot Cricket
          </h1>

          <p className="text-white text-lg mb-4">
            Real Stadiums. Real Strategy. Real Cricket.
          </p>

          <p className="text-white text-base leading-relaxed mb-6">
            Multiplayer & AI Modes · Dynamic weather, pitch conditions, and
            career progression · Optimized for mid to high-end Android & iOS
            devices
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

      <hr class="border-t-5 border-purple-800" />

      <section className="bg-white py-12 px-6 md:px-16">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl  text-center text-white mb-8 bg-red-800">
          Feature Of Mobile Sports Gaming
        </h2>

        {/* Intro Text */}
        <div className="max-w-4xl mx-auto text-gray-700 text-lg leading-relaxed mb-12">
          <p className="mb-4">
            <span className="font-semibold">
              Engineering the Future of Mobile Sports Gaming
            </span>
          </p>
          <p className="mb-4">
            At <span className="font-semibold">BC Game</span>, we combine
            software engineering precision with a deep understanding of the
            sports gaming world. Our team of developers, designers, and
            strategists are committed to pushing the boundaries of what’s
            possible in mobile sports games — making every touch, swipe, and
            goal feel real and rewarding.
          </p>
          <p className="mb-4">
            We don't just develop games. We build interactive ecosystems where
            fans compete, connect, and stay engaged. Every line of code we
            write, every character we animate, and every feature we deploy is
            aimed at delivering speed, realism, and long-term engagement.
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          <div className="bg-red-800 text-white rounded-2xl p-6 shadow-md">
            <h3 className="text-2xl font-bold mb-2">1</h3>
            <p>Expertise in Unity, Unreal Engine, C++, Kotlin & Swift</p>
          </div>
          <div className="bg-red-800 text-white rounded-2xl p-6 shadow-md">
            <h3 className="text-2xl font-bold mb-2">2</h3>
            <p>Real-time multiplayer integration with server scaling</p>
          </div>
          <div className="bg-red-800 text-white rounded-2xl p-6 shadow-md">
            <h3 className="text-2xl font-bold mb-2">3</h3>
            <p>Agile development methodology for faster delivery</p>
          </div>
          <div className="bg-red-800 text-white rounded-2xl p-6 shadow-md">
            <h3 className="text-2xl font-bold mb-2">4</h3>
            <p>Focus on code quality, data security & seamless UX</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MainSection;
