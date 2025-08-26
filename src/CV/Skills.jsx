import React from 'react'
import { Link } from 'react-router-dom'

export default function Skill() {
  const skills = ["C++", "HTML", "CSS", "JavaScript", "React.JS", "SQL"];
  const projects = [
    "Student Admission Portal (HTML, CSS, JS)",
    "Typing Speed Analyzer (HTML, CSS, JS)",
    "Google Drive (C++)",
    "Word Guess Game (C++)",
    "Event Manager App (React.Js)",
    "Weather Forecast App (React.JS)"
  ];

  return (
    <div className="py-24 w-full px-6 bg-gradient-to-b from-[#1a1025] via-purple-950 to-[#1a1025] text-[#f3e8ff]">
      
      {/* skills heading */}
      <h1 className="text-4xl font-extrabold text-pink-400 mb-14 text-center drop-shadow-lg">
        My Skills
      </h1>

      {/* skill cards */}
      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 mb-24 max-w-6xl mx-auto">
        {skills.map((skill) => (
          <li key={skill}>
            <div className="bg-purple-950 border border-purple-900 p-6 rounded-2xl shadow-lg transform transition duration-500 hover:-translate-y-2 hover:scale-105 hover:shadow-[0_0_25px_rgba(217,70,239,0.6)] hover:border-pink-400 text-center font-semibold text-[#f3e8ff] hover:text-pink-300">
              {skill}
            </div>
          </li>
        ))}
      </ul>

      {/* projects heading */}
           <h1 className="text-4xl font-extrabold text-pink-400 mb-14 text-center drop-shadow-lg">
        My Projects
      </h1>

      {/* project cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {projects.map((project) => (
          <Link 
            to="#" 
            key={project} 
            className="group bg-purple-950 border border-purple-900 rounded-2xl p-8 shadow-lg transform transition duration-500 hover:-translate-y-2 hover:scale-105 hover:shadow-[0_0_30px_rgba(217,70,239,0.6)] hover:border-pink-400 flex flex-col justify-between"
          >
            <h2 className="text-lg font-semibold text-[#f3e8ff] group-hover:text-pink-300 mb-2 transition">
              {project}
            </h2>
  
          </Link>
        ))}
      </div>
    </div>
  )
}
