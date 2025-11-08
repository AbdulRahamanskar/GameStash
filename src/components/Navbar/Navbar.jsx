import React, { useState } from "react";
import profile_pic from "../../assets/abdul_white.png";
import { RiMenu3Fill, RiCloseFill } from "react-icons/ri";
import { Link } from "react-scroll";

const Navbar = () => {
  const [menu, setMenu] = useState(false);

  const navItems = [
    { id: 1, text: "Home" },
    { id: 2, text: "About" },
    { id: 3, text: "Projects" },
    { id: 4, text: "Experience" },
    { id: 5, text: "Contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200 transition-all duration-300">
      <div className="max-w-screen-2xl container mx-auto px-6 md:px-20 flex justify-between items-center h-16">
        {/* Logo Section */}
        <div className="flex items-center space-x-3">
          <img
            src={profile_pic}
            alt="Profile"
            className="h-11 w-11 rounded-full border-2 border-blue-500 shadow-sm hover:scale-105 transition-transform duration-300 cursor-pointer"
          />
          <div>
            <h1 className="font-bold text-xl text-gray-800 cursor-pointer">
              Abdul<span className="text-blue-600">.</span>
            </h1>
            <p className="text-sm text-gray-500 -mt-1">Web Developer</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex space-x-10 font-medium text-gray-700">
          {navItems.map(({ id, text }) => (
            <li key={id} className="relative group cursor-pointer">
              <Link
                to={text}
                smooth={true}
                duration={500}
                offset={-70}
                activeClass="active"
                className="hover:text-blue-600 transition-colors duration-200">
                {text}
              </Link>
              {/* Underline Animation */}
              <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Icon */}
        <div
          onClick={() => setMenu(!menu)}
          className="md:hidden text-2xl text-gray-700 cursor-pointer hover:text-blue-600 transition-all duration-200">
          {menu ? <RiCloseFill /> : <RiMenu3Fill />}
        </div>
      </div>

      {/* Mobile Navigation */}
      {menu && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg animate-slide-down">
          <ul className="flex flex-col items-center space-y-6 py-10 text-lg font-medium text-gray-700">
            {navItems.map(({ id, text }) => (
              <li key={id} className="w-full text-center">
                <Link
                  onClick={() => setMenu(false)}
                  to={text}
                  smooth={true}
                  duration={500}
                  offset={-70}
                  className="block py-2 hover:text-blue-600 transition-colors duration-200">
                  {text}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
