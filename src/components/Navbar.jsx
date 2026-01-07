import React, { useState } from "react";
// import { div, nav } from "framer-motion/client";
// import { FaXmark, FarBars } from 'react-icons/fa6'
// import { FaXmark } from "react-icons/fa6";
// import { FarBars } from "react-icons/fa6";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  return (
    <nav className="fixed w-full z-50 bg-dark-100/90 backdrop-blur-sm py-4 px-9 shadow-lg">
      <div className="container flex justify-between mx-auto items-center">
        <div>
          <a
            href="#"
            className="text-2xl font-bold text-white items-center gap-2"
          >
            Vikas
            <span className="text-blue-600">Prasad Koiri</span>
            <div className="w-4 h-4 bg-blue-600 rounded-full"></div>
          </a>
        </div>
        <div className="hidden md:flex space-x-10">
          <a
            href="#home"
            className="relative text-white/80 transition duration-300 hover:text-blue-400 group"
          >
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
            <span>Home</span>
          </a>

          <a
            href="#about"
            className="relative text-white/80 transition duration-300 hover:text-blue-400 group"
          >
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
            <span>About</span>
          </a>

          <a
            href="#skills"
            className="relative text-white/80 transition duration-300 hover:text-blue-400 group"
          >
            <span className="absolute left-0 -bottom-1 w-0 h-0.5  bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
            <span>Skill</span>
          </a>

          <a
            href="#projects"
            className="relative text-white/80 transition duration-300 hover:text-blue-400 group"
          >
            <span className="absolute left-0 -bottom-1 w-0 h-0.5  bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
            <span>Projects</span>
          </a>

           <a
            href="#experience"
            className="relative text-white/80 transition duration-300 hover:text-blue-400 group"
          >
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
            <span>Experience</span>
          </a>

          <a
            href="#contact"
            className="relative text-white/80 transition duration-300 hover:text-blue-400 group"
          >
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
            <span>Contact</span>
          </a>

         
        </div>
        {/* MOBILE BUTTONS */}
        {/* <div className="md:hidden">
          {showMenu ? (
            <FarBars onClick={() => { setShowMenu(!showMenu); }}
              className="text-2xl cursor-pointer"
            />
          ) : (
            <FaXmark onClick={() => { setShowMenu(!showMenu); }}
              className="text-2xl cursor-pointer"
            />
          )}
        </div> */}
      </div>

      {/* MOBILE MENUS */}
      {showMenu && (
        <div className="md:hidden mt-4 bg-dark-300 h-screen rounded-lg p-4 flex-col space-y-4 text-center justify-center">
          <a onClick={() => { setShowMenu(!showMenu); }}
            href="#home"
            className="relative text-white/80 transition duration-300 hover:text-blue-400 group"
          >
            <span>Home</span>
          </a>

          <a onClick={() => { setShowMenu(!showMenu); }}
            href="#about"
            className="relative text-white/80 transition duration-300 hover:text-blue-400 group"
          >
            <span>About</span>
          </a>

          <a onClick={() => { setShowMenu(!showMenu); }}
            href="#skill"
            className="relative text-white/80 transition duration-300 hover:text-blue-400 group"
          >
            <span>Skill</span>
          </a>

          <a onClick={() => { setShowMenu(!showMenu); }}
            href="#projects"
            className="relative text-white/80 transition duration-300 hover:text-blue-400 group"
          >
            <span>Projects</span>
          </a>

          <a onClick={() => { setShowMenu(!showMenu); }}
            href="#contact"
            className="relative text-white/80 transition duration-300 hover:text-blue-400 group"
          >
            <span>Contact</span>
          </a>

          <a onClick={() => { setShowMenu(!showMenu); }}
            href="#experience"
            className="relative text-white/80 transition duration-300 hover:text-blue-400 group"
          >
            <span>Experience</span>
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
