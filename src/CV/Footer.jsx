import React from 'react'
import { Link } from 'react-router-dom'

export default function Foot() {
  return (
   <footer className="w-full bg-[#1a1025] text-[#f3e8ff] py-14 px-10 border-t border-purple-900">
  <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        
        <div>
          <h2 className="text-xl font-bold text-white mb-5 tracking-wide">Resources</h2>
          <ul className="space-y-3 text-base">
            {["Home","About","Skills","Contact"].map((item) => (
              <li key={item}>
                <Link 
                  to={item==="Home" ? "/" : `/${item.toLowerCase()}`} 
                  className="hover:text-pink-400 transition-colors duration-300"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-bold text-white mb-5 tracking-wide">Socials</h2>
          <ul className="space-y-3 text-base">
            <li>
              <a 
                href="https://www.instagram.com/areebamajeed212?igsh=MWpkczMzemJ2b2pjNw==" 
                target="_blank" 
                rel="noreferrer" 
                className="hover:text-pink-400 transition-colors duration-300"
              >
                Instagram
              </a>
            </li>
            <li>
              <a 
                href="https://github.com/areeba-majeed" 
                target="_blank" 
                rel="noreferrer" 
                className="hover:text-pink-400 transition-colors duration-300"
              >
                Github
              </a>
            </li>
            <li>
              <a 
                href="https://www.linkedin.com/in/areeba-majeed-awan-9283aa28a" 
                target="_blank" 
                rel="noreferrer" 
                className="hover:text-pink-400 transition-colors duration-300"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-bold text-white mb-5 tracking-wide">About Me</h2>
          <p className="text-[#f3e8ff] text-sm leading-relaxed">
            Passionate frontend developer building aesthetic and functional digital experiences. Always learning, always creating.
          </p>
        </div>
      </div>

      <div className="text-center mt-10 text-purple-400 text-sm">
        © {new Date().getFullYear()} Areeba Majeed. All Rights Reserved.
      </div>
    </footer>
  )
}
