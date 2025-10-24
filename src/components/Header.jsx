import React from "react";

export default function Header({ name }) {
  return (
    <header className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50 transition-all duration-300">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo / Name */}
        <div className="flex items-center space-x-3">
          <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-linear-to-r from-indigo-600 to-blue-600 hover:scale-105 transition-transform duration-300">
            {name}
          </h1>
          <span className="text-sm text-gray-500 tracking-wide">— Portfolio</span>
        </div>

        {/* Navigation Links */}
        <nav>
          <ul className="flex gap-6 text-gray-700 font-medium">
            {["Home", "About", "Projects", "Contact"].map((item, index) => (
              <li key={index}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="relative hover:text-indigo-600 transition-colors duration-300 
                             after:content-[''] after:block after:w-0 after:h-0.5 after:bg-indigo-600 
                             after:transition-all after:duration-300 hover:after:w-full"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
