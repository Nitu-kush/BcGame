import React from "react";
import Navbar from "./components/Navbar";
import MainSection from "./components/MainSection";
import GameLanding from "./components/GameLanding";
import Contact from "./components/contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Navbar />
      <MainSection />
      <GameLanding />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
