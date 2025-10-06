"use client";
import React from "react";
import "../globals.css";

const projects = [
  {
    title: "Project 1",
    description: "A creative project built with Next.js.",
    link: "https://pro2-plum.vercel.app/",
  },
  {
    title: "Project 2",
    description: "An amazing portfolio style project.",
    link: "https://shaid-kappa.vercel.app/",
  },
  {
    title: "Project 3",
    description: "Modern design with TailwindCSS.",
    link: "https://adil-sandy.vercel.app/",
  },
  {
    title: "Project 4",
    description: "Another stylish project demo.",
    link: "https://wajid-xi.vercel.app/",
  },
];

const ProjectsPage = () => {
  return (
    <main className="relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-black via-blue-900 to-black text-white px-6">
      {/* Background Animation */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="animate-pulse bg-blue-700 opacity-20 w-full h-full"></div>
      </div>

      {/* Content */}
      <div className="z-10 w-full max-w-5xl text-center">
        <h1 className="text-4xl font-bold mb-4">My Projects</h1>
        <p className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto">
          Here are some of the projects I’ve worked on as an 
          <span className="text-blue-400 font-semibold"> AI Developer</span>.  
          Each project reflects my passion for modern design, clean code, and 
          creating meaningful digital experiences. Explore them below:
        </p>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-900 bg-opacity-70 border border-blue-500 rounded-2xl p-6 shadow-lg hover:scale-105 transition"
            >
              <h2 className="text-2xl font-semibold mb-3">{project.title}</h2>
              <p className="text-gray-300 mb-4">{project.description}</p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-2 bg-blue-600 hover:bg-blue-800 rounded-lg text-white font-medium shadow-md transition"
              >
                View Project
              </a>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default ProjectsPage;
