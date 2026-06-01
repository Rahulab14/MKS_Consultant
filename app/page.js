"use client";

import React from "react";
import IntegratedHero from "./facilities/page";
import Home2 from "./home1/components1/Home2";
import Home3 from "./home1/components1/Home3";
import Home4 from "./home1/components1/Home4";
import Home5 from "./home1/components1/Home5";
import Footer from "./home1/components1/Footer";

// The component containing the grey-to-white gradient transition
function HeroSection() {
  return (
    <div className="w-full min-h-screen bg-white font-sans antialiased">
      {/* The Gradient Container */}
      <div className="w-full h-[60vh] bg-gradient-to-b from-zinc-300 via-zinc-50 to-white flex flex-col items-center justify-center px-4">
        
       

      </div>
    </div>
  );
}

// Main Page Component
export default function Page() {
  return (
    <div style={{ backgroundColor: "#0B0B0C", minHeight: "100vh" }}>
      <IntegratedHero />
      
       
      
      <Home2 />
      <Home3 />
      <Home4 />
      <Home5 />
      <Footer />
    </div>
  );
}