"use client";
import React from "react";
import "../globals.css";

const AboutPage = () => {
  return (
    <main className="relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-black via-blue-900 to-black text-white">
      {/* Background Animation */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="animate-pulse bg-blue-700 opacity-20 w-full h-full"></div>
      </div>

      {/* Content */}
      <div className="z-10 flex flex-col items-center text-center space-y-6 max-w-2xl px-4">
        {/* Profile Pic with Zoom */}
        <img
          src="si.png"
          alt="Profile"
          className="w-60 h-60 rounded-full border-4 border-blue-500 shadow-lg animate-zoom"
        />

        {/* Heading */}
        <h1 className="text-4xl font-bold">About Me</h1>

        {/* Paragraph */}
        <p className="text-lg leading-relaxed">
          I’m <span className="text-blue-400 font-semibold">Muhammad Hasnain</span> from 
          <span className="text-blue-400 font-semibold"> Lalian</span>.  
          I am an <span className="text-blue-400 font-semibold">AI Developer</span> with a passion for building 
          intelligent, modern, and creative digital solutions.  
          My focus is on exploring Artificial Intelligence to create innovative 
          applications that make life easier and smarter.  
          With every project, I strive to learn, grow, and deliver the best of technology.
        </p>
      </div>
    </main>
  );
};

export default AboutPage;
