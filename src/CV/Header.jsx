import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Head() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-[#1a1025] backdrop-blur-md shadow-xl px-6 py-4 flex justify-between items-center z-50 border-b border-purple-900">
      
      {/* Logo */}
      <Link
        to="/"
        className="text-2xl md:text-3xl font-extrabold tracking-wide text-pink-400 hover:text-pink-300 transition-transform duration-300 hover:scale-110"
      >
        Portfolio.
      </Link>

      {/* Desktop Menu */}
      <nav className="hidden md:block">
        <ul className="flex space-x-8 text-lg font-medium">
          {["Home", "About", "Skills", "Contact"].map((item) => (
            <li key={item} className="relative group">
              <NavLink
                to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                className={({ isActive }) =>
                  `pb-1 transition duration-300 ${
                    isActive
                      ? "text-pink-400"
                      : "text-[#f3e8ff] hover:text-pink-300"
                  }`
                }
              >
                {item}
              </NavLink>
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-pink-400 transition-all duration-300 group-hover:w-full"></span>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile Hamburger Button */}
      <button
        className="md:hidden text-pink-400 focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        ☰
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <nav className="absolute top-full left-0 w-full bg-[#1a1025] border-t border-purple-900 md:hidden">
          <ul className="flex flex-col items-center space-y-4 py-6 text-lg font-medium">
            {["Home", "About", "Skills", "Contact"].map((item) => (
              <li key={item}>
                <NavLink
                  to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                  className={({ isActive }) =>
                    `transition duration-300 ${
                      isActive
                        ? "text-pink-400"
                        : "text-[#f3e8ff] hover:text-pink-300"
                    }`
                  }
                  onClick={() => setIsOpen(false)} // close menu after click
                >
                  {item}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
