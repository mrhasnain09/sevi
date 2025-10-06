"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";

const Header = () => {
  return (
    <header className="w-full bg-gray-900 text-white py-4 px-6 fixed top-0 left-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Logo + Site Name */}
        <div className="flex items-center space-x-3">
          <Image 
            src="/si.png"   // apni image ka path yahan dalain (public folder main rakhna)
            alt="Logo"
            width={40}
            height={40}
            className="rounded-full border border-gray-600"
          />
          <span className="text-xl font-bold">Muhammad Hasnain</span>
        </div>

        {/* Navigation Links */}
        <nav className="flex space-x-6">
          <Link href="/" className="hover:text-blue-400 transition">Home</Link>
          <Link href="/Myprojects" className="hover:text-blue-400 transition">My Projects</Link>
          <Link href="/about" className="hover:text-blue-400 transition">About</Link>
          <Link href="/contact" className="hover:text-blue-400 transition">Contact</Link>
        </nav>

      </div>
    </header>
  );
};

export default Header;
