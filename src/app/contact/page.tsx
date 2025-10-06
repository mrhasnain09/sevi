"use client";
import React from "react";
import "../globals.css";

const ContactPage = () => {
  return (
    <main className="relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-black via-blue-900 to-black text-white">
      {/* Background Animation */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="animate-pulse bg-blue-700 opacity-20 w-full h-full"></div>
      </div>

      {/* Contact Content */}
      <div className="z-10 flex flex-col items-center text-center space-y-6 w-full max-w-2xl px-6">
        {/* Heading */}
        <h1 className="text-4xl font-bold mb-4">Contact Me</h1>
        <p className="text-lg mb-6">
          Let’s connect! Feel free to reach out for collaborations or just a friendly hello.
        </p>

        {/* Contact Form */}
        <form className="flex flex-col w-full space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="px-4 py-3 rounded-lg bg-gray-900 text-white border border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="px-4 py-3 rounded-lg bg-gray-900 text-white border border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="px-4 py-3 rounded-lg bg-gray-900 text-white border border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-600"
          ></textarea>
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 hover:bg-blue-800 rounded-lg text-lg font-semibold shadow-md transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </main>
  );
};

export default ContactPage;
