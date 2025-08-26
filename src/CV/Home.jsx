import React from 'react'

export default function Home() {
  return (
   <section className="relative w-full min-h-screen flex flex-col items-center justify-center text-center px-6 
bg-gradient-to-br from-[#1a1025] via-purple-950 to-[#1a1025] overflow-hidden">

      {/* animated background glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/20 via-transparent to-purple-500/20 animate-pulse"></div>
      
      <div className="relative z-10 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold text-white leading-snug drop-shadow-lg">
          Hi, I'm{" "}
          <span className="text-pink-400 relative inline-block transition-transform duration-500 hover:scale-105 hover:drop-shadow-[0_0_20px_rgba(217,70,239,0.8)]">
            Areeba Majeed
          </span>
        </h1>
        <h2 className="text-xl md:text-2xl font-medium text-[#f3e8ff] mt-3">
          Frontend Developer
        </h2>
        <p className="text-base md:text-lg text-purple-200 mt-5">
          I craft modern, responsive, and user-friendly web applications with a passion for detail and design.
        </p>
      </div>
    </section>
  )
}
