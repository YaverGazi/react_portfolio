
import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-scroll"; // 🔹 Ekledik

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-black text-white px-8 md:px-16 lg:px-24">
      <div className="container py-2 flex justify-between items-center">
        <div className="text-2xl font-bold hidden md:inline">Yaver</div>

        {/* Menü büyük ekranlar */}
        <div className="hidden md:flex space-x-6">
          <Link to="home" smooth={true} duration={600} className="cursor-pointer hover:text-gray-400">Home</Link>
          <Link to="about" smooth={true} duration={600} className="cursor-pointer hover:text-gray-400">About Me</Link>
          <Link to="services" smooth={true} duration={600} className="cursor-pointer hover:text-gray-400">Services</Link>
          <Link to="projects" smooth={true} duration={600} className="cursor-pointer hover:text-gray-400">Projects</Link>
          <Link to="contact" smooth={true} duration={600} className="cursor-pointer hover:text-gray-400">Contact</Link>
        </div>

        {/* Buton büyük ekranlar */}
        <Link
          to="contact"
          smooth={true}
          duration={600}
          className="hidden md:inline bg-gradient-to-r from-green-400 to-blue-500 text-white transform transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full cursor-pointer"
        >
          Connect Me
        </Link>

        {/* Hamburger ikon küçük ekranlar */}
        <div className="md:hidden" onClick={toggleMenu}>
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </div>
      </div>

      {/* Mobil menü */}
      {isOpen && (
        <div className="md:hidden bg-black px-8 pb-4 space-y-2 flex flex-col">
          <Link to="home" smooth={true} duration={600} onClick={toggleMenu} className="hover:text-gray-400 cursor-pointer">Home</Link>
          <Link to="about" smooth={true} duration={600} onClick={toggleMenu} className="hover:text-gray-400 cursor-pointer">About Me</Link>
          <Link to="service" smooth={true} duration={600} onClick={toggleMenu} className="hover:text-gray-400 cursor-pointer">Services</Link>
          <Link to="project" smooth={true} duration={600} onClick={toggleMenu} className="hover:text-gray-400 cursor-pointer">Projects</Link>
          <Link to="contact" smooth={true} duration={600} onClick={toggleMenu} className="hover:text-gray-400 cursor-pointer">Contact</Link>

          <Link
            to="contact"
            smooth={true}
            duration={600}
            onClick={toggleMenu}
            className="bg-gradient-to-r from-green-400 to-blue-500 text-white px-4 py-2 rounded-full mt-2 cursor-pointer"
          >
            Connect Me
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
