"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FaFacebook, FaInstagram, FaGithub, FaCloud } from "react-icons/fa";

const Navbar = () => {
  return (
    <header className="w-full bg-gradient-to-r from-black via-blue-900 to-black shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Left: Profile Image */}
        <div className="flex items-center space-x-3">
          <Image
            src="/profile.jpg" // اپنی image /public/profile.jpg میں رکھیں
            alt="Muhammad Hasnain"
            width={50}
            height={50}
            className="rounded-full border-2 border-blue-500"
          />
        </div>

        {/* Center: Name */}
        <div className="text-white font-bold text-2xl tracking-wide">
          Muhammad Hasnain
        </div>

        {/* Right: Navigation + Social */}
        <div className="flex items-center space-x-6">

          {/* Navigation */}
          <nav className="flex space-x-4 text-white font-medium">
            <Link href="/" className="hover:text-blue-400 transition">Home</Link>
            <Link href="/projects" className="hover:text-blue-400 transition">My Projects</Link>
            <Link href="/about" className="hover:text-blue-400 transition">About</Link>
            <Link href="/contact" className="hover:text-blue-400 transition">Contact</Link>
          </nav>

          {/* Social Icons */}
          <div className="flex space-x-3 text-white text-xl ml-4">
            <a href="https://web.facebook.com/profile.php?id=61580287692472" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition">
              <FaFacebook />
            </a>
            <a href="https://www.instagram.com/hasnainbashir2009/?__pwa=1" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500 transition">
              <FaInstagram />
            </a>
            <a href="https://github.com/mrhasnain09" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400 transition">
              <FaGithub />
            </a>
            <a href="https://vercel.com/muhammad-hasnains-projects-987f63e8" target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition">
              <FaCloud />
            </a>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Navbar;
