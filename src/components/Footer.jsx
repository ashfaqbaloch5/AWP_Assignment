import React from "react";

export default function Footer({ name }) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-linear-to-r from-gray-900 via-gray-800 to-gray-900 text-white py-10 mt-12 shadow-inner">
      <div className="container mx-auto px-6 text-center">

        {/* Contact Details */}
        <p className="text-lg font-medium tracking-wide">
          Contact: <a href="mailto:your.email@example.com" className="hover:text-indigo-400 transition duration-300">your.email@example.com</a>
        </p>

        {/* Social Links */}
        <div className="mt-5 flex justify-center space-x-6">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-white transition-all duration-300 hover:scale-110"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-300 hover:text-white transition-all duration-300 hover:scale-110"
          >
            LinkedIn
          </a>
        </div>

        {/* Divider Line */}
        <div className="mt-6 w-24 h-1 mx-auto bg-linear-to-r from-indigo-500 to-blue-500 rounded-full"></div>

        {/* Copyright */}
        <p className="mt-6 text-sm text-gray-400">
          &copy; {year} <span className="text-gray-200 font-semibold">{name}</span>. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
