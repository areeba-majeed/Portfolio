import React from 'react'

export default function Contact() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-[#1a1025] via-purple-950 to-[#1a1025] text-[#f3e8ff] flex justify-center">
      <div className="max-w-3xl w-full text-center">
        
        {/* heading */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-pink-400 drop-shadow-lg">
          Contact Me
        </h1>
        <p className="mt-4 text-purple-200 text-lg">
          Let’s connect! Feel free to reach out through any of these platforms.
        </p>

        {/* contact links */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-8">
          
          {[
            {
              title: "Instagram",
              desc: "Follow me for updates",
              link: "https://www.instagram.com/areebamajeed212?igsh=MWpkczMzemJ2b2pjNw=="
            },
            {
              title: "LinkedIn",
              desc: "Grow our professional network",
              link: "https://www.linkedin.com/in/areeba-majeed-awan-9283aa28a"
            },
            {
              title: "GitHub",
              desc: "Explore my code & projects",
              link: "https://github.com/areeba-majeed"
            },
            {
              title: "Email",
              desc: "areebamajeed212@gmail.com",
              link: "mailto:areebamajeed212@gmail.com"
            }
          ].map(({ title, desc, link }) => (
            <a 
              href={link} 
              key={title}
              target="_blank" 
              rel="noreferrer" 
              className="group bg-purple-950 border border-purple-900 rounded-2xl p-8 shadow-lg transform transition duration-500 hover:-translate-y-2 hover:scale-105 hover:shadow-[0_0_30px_rgba(217,70,239,0.5)] hover:border-pink-400"
            >
              <h2 className="text-xl font-semibold text-[#f3e8ff] group-hover:text-pink-300 transition">{title}</h2>
              <p className="text-sm text-purple-300 mt-2 group-hover:text-purple-200">{desc}</p>
            </a>
          ))}

        </div>
      </div>
    </section>
  )
}
