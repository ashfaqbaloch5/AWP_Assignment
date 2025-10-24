import React from "react";
import ProjectCard from "./ProjectCard";

const projects = [
  {
    id: 1,
    title: "Calculator UI",
    description: "A responsive calculator built in React with Tailwind CSS.",
    link: "#",
  },
  {
    id: 2,
    title: "E-commerce Mockup",
    description: "Product listing and cart behavior using React state and context.",
    link: "#",
  },
  {
    id: 3,
    title: "Flash Sale Component",
    description: "A React component with countdown and carousel for promotions.",
    link: "#",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="mt-16 bg-linear-to-br from-[#F8FAFC] via-[#EEF2FF] to-[#E0F2FE] p-10 rounded-2xl shadow-lg"
    >
      <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-indigo-600 mb-10 text-center hover:scale-105 transition-transform duration-300">
        Projects
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => (
          <ProjectCard
            key={p.id}
            title={p.title}
            description={p.description}
            link={p.link}
          />
        ))}
      </div>
    </section>
  );
}
