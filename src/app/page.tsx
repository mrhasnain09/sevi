"use client";
import React from "react";

const HomePage = () => {
  return (
    <main className="relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-black via-blue-900 to-black text-white">
      {/* Moving Animation Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="animate-pulse bg-blue-700 opacity-20 w-full h-full"></div>
      </div>

      {/* Center Content */}
      <div className="z-10 flex flex-col items-center text-center space-y-6">
        {/* Profile Pic with Zoom Animation */}
        <img
          src="si.png"
          alt="Profile"
          className="w-60 h-60 rounded-full border-4 border-blue-500 shadow-lg animate-zoom"
        />

        {/* Heading */}
        <h1 className="text-4xl font-bold">Welcome to My Portfolio</h1>
        <p className="text-lg max-w-xl">
          Hi! I’m building my portfolio website using Next.js 15 and Tailwind CSS.
        </p>

        {/* Button */}
        <button className="px-6 py-3 bg-blue-600 hover:bg-blue-800 rounded-lg text-lg font-semibold shadow-md transition">
          Get Started
        </button>
      </div>
    </main>
  );
};

export default HomePage;
