import React from "react";
import profile from "../assets/John.jpg"; // add your image

export default function About({ name, interest }) {
  return (
    <section
      id="about"
      className="mt-12 bg-linear-to-br from-[#F8FAFC] via-[#EEF2FF] to-[#E0F2FE] rounded-2xl shadow-xl p-10 transition-all duration-500 hover:shadow-3xl hover:-translate-y-1"
    >
      <h2 className="text-4xl font-extrabold mb-8 text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-indigo-600 hover:scale-105 transition-transform duration-300">
        About Me
      </h2>

      <div className="flex flex-col md:flex-row items-center gap-10">
        <div className="relative group">
          <img
            src={profile}
            alt="Profile"
            className="w-44 h-44 rounded-full object-cover shadow-lg border-4 border-white transition-transform duration-300 group-hover:scale-110 group-hover:shadow-2xl"
          />
          <span className="absolute inset-0 rounded-full bg-linear-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-40 blur-lg transition-all duration-300 -z-10"></span>
        </div>

        <div className="text-center md:text-left transition-all duration-300">
          <p className="text-2xl font-bold text-gray-800 hover:text-indigo-600 transition-colors duration-300">
            {name}
          </p>
          <p className="text-gray-600 mt-1 italic hover:text-blue-600 transition-colors duration-300">
            {interest}
          </p>

          <p className="mt-5 text-gray-700 leading-relaxed max-w-xl hover:text-gray-900 transition-colors duration-300">
            I am a dedicated and creative web developer specializing in building
            modern, scalable, and elegant web applications. With expertise in{" "}
            <span className="font-semibold text-indigo-600 hover:text-indigo-800 transition-colors duration-300">
              React.js
            </span>{" "}
            and{" "}
            <span className="font-semibold text-blue-600 hover:text-blue-800 transition-colors duration-300">
              Tailwind CSS
            </span>
            , I focus on delivering responsive UIs and smooth user experiences.
            My goal is to craft meaningful digital solutions that blend design
            and functionality seamlessly.
          </p>

          <button className="mt-6 px-6 py-2 bg-linear-to-r from-indigo-600 to-blue-600 text-white font-medium rounded-full shadow-md hover:shadow-xl hover:scale-105 hover:from-blue-600 hover:to-indigo-600 transition-all duration-300">
            Contact Me
          </button>
        </div>
      </div>
    </section>
  );
}
