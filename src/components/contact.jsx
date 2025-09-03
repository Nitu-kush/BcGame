import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

function contact() {
  return (
    <div>
      <div className="bg-gradient-to-br from-green-800 to-green-950 text-white px-12 py-16 shadow-lg">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold">Contact Us</h1>
        </div>

        <div className="flex flex-col lg:flex-row justify-between items-start gap-12">
          <div className="flex-1 space-y-4 text-left">
            <h3 className="text-2xl font-semibold">
              Let's Build Your Sports Game Together
            </h3>
            <p className="text-base leading-relaxed">
              Whether you're a startup, publisher, or sports brand — we can turn
              your idea into a top-performing mobile game.
            </p>
          </div>
          <div className="flex-1 bg-white/20 p-6 rounded-lg flex flex-col gap-4 text-right">
            <input
              type="text"
              placeholder="Name"
              className="p-3 rounded-md border-none text-black text-base focus:outline-none bg-white"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="p-3 rounded-md border-none text-black text-base focus:outline-none bg-white"
            />
            <input
              type="number"
              placeholder="Number"
              className="p-3 rounded-md border-none text-black text-base focus:outline-none bg-white"
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-[#188E00] to-[#21C001] text-black font-bold py-3 rounded-md transition duration-300 hover:bg-yellow-400"
            >
              Send Message
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default contact;
