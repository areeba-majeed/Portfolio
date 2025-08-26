import React from 'react'

export default function About() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-[#1a1025] via-purple-950 to-[#1a1025] text-[#f3e8ff] overflow-hidden">
      {/* heading */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-center text-pink-400 drop-shadow-lg">
        About Me
      </h1>

      {/* content card */}
      <div className="mt-12 max-w-4xl mx-auto bg-purple-950 border border-purple-900 p-8 md:p-12 rounded-2xl shadow-lg transform transition duration-500 hover:-translate-y-2 hover:shadow-[0_0_35px_rgba(217,70,239,0.5)] hover:border-pink-400">
        <p className="leading-relaxed text-purple-100 text-lg md:text-xl">
          I am an undergraduate student at <span className="text-pink-300 font-semibold">FAST NUCES</span> with a passion for web development and problem-solving.
          Skilled in <span className="text-pink-400 font-semibold">C++, HTML, CSS, JavaScript, React.js, and SQL</span>, 
          I specialize in building responsive, scalable, and user-focused applications.
        </p>

        <p className="mt-6 leading-relaxed text-purple-100 text-lg md:text-xl">
          I enjoy working with APIs to create seamless integrations and dynamic features. 
          My approach combines clean code practices with creative UI/UX principles 
          to deliver elegant, functional experiences.
        </p>

        <p className="mt-6 leading-relaxed text-purple-100 text-lg md:text-xl">
          Beyond academics, I sharpen my skills with projects like 
          <span className="text-pink-400 font-semibold"> typing speed analyzers, weather apps, and student portals</span>.
          For me, coding is about solving real problems and bringing ideas to life.
        </p>
      </div>
    </section>
  )
}
