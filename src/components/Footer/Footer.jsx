import React from "react";
import { FaLinkedin } from "react-icons/fa";
import { IoLogoGithub } from "react-icons/io";
import { IoLogoInstagram } from "react-icons/io5";
import { SiGmail } from "react-icons/si";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-white text-gray-800 pt-16 pb-10 overflow-hidden transition-colors duration-500">
      {/* Background Accent */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute w-[600px] h-[600px] bg-blue-100/40 blur-[160px] top-[-250px] left-[-150px]"></div>
        <div className="absolute w-[500px] h-[500px] bg-pink-100/40 blur-[160px] bottom-[-150px] right-[-150px]"></div>
      </div>

      {/* Footer Content */}
      <div className="max-w-screen-2xl container mx-auto px-4 md:px-20 flex flex-col items-center justify-center text-center">
        {/* Social Icons */}
        <div className="flex space-x-6 mb-6">
          <a
            href="https://www.linkedin.com/in/shaik-abdul-rahaman-76452b214/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-700 hover:scale-110 transition-all duration-300">
            <FaLinkedin size={26} />
          </a>
          <a
            href="https://github.com/AbdulRahamanskar"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 hover:text-gray-900 hover:scale-110 transition-all duration-300">
            <IoLogoGithub size={26} />
          </a>
          <a
            href="https://www.instagram.com/__abdul.rahaman/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-pink-500 hover:text-pink-600 hover:scale-110 transition-all duration-300">
            <IoLogoInstagram size={26} />
          </a>
          <a
            href="mailto:abdulrahaman.7779@gmail.com"
            className="text-red-500 hover:text-red-600 hover:scale-110 transition-all duration-300">
            <SiGmail size={24} />
          </a>
        </div>

        {/* Footer Text */}
        <div className="border-t border-gray-200 w-3/4 md:w-1/2 my-6"></div>

        <div className="flex flex-col items-center space-y-2">
          <p className="text-sm md:text-base text-gray-600">
            Designed & Built with 💙 by{" "}
            <span className="font-semibold text-blue-700">
              Shaik Abdul Rahaman
            </span>
          </p>
          <p className="text-xs text-gray-500">
            &copy; {year} All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
