import React from "react";

export default function ProjectCard({ title, description, link }) {
  return (
    <div
      className="bg-white rounded-xl shadow-md border border-gray-200 p-6 
                 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
    >
      <h3 className="text-2xl font-bold text-gray-800 mb-3">{title}</h3>
      <p className="text-gray-600 mb-5">{description}</p>
      <div className="flex justify-end">
        <a
          href={link || "#"}
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2.5 rounded-full text-white font-medium shadow-md 
                     bg-linear-to-r from-indigo-600 to-blue-600 
                     hover:from-blue-600 hover:to-indigo-600 
                     hover:shadow-lg hover:scale-105 
                     transition-all duration-300"
        >
          View Details
        </a>
      </div>
    </div>
  );
}
