"use client";
import React from "react";
import { FaFacebook, FaInstagram, FaGithub, FaCloud, FaTiktok, } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full bg-gradient-to-r from-black via-blue-900 to-black text-white py-6 ">
      <div className="max-w-7xl mx-auto px-9 flex flex-col md:flex-row items-center justify-between">

        {/* Left: Copyright */}
        <p className="text-sm mb-4 md:mb-0">
          © {new Date().getFullYear()} Muhammad Hasnain. All rights reserved.
        </p>

        {/* Right: Social Icons */}
        <div className="flex space-x-4 text-xl">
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
          <a href="https://www.tiktok.com/@hasnainbashir29" target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition">
            <FaTiktok />
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
