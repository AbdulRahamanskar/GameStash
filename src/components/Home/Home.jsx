import React from "react";
import { AiFillLinkedin, AiFillInstagram, AiFillGithub, AiFillHtml5 } from "react-icons/ai";
import { RiCss3Fill, RiJavascriptFill, RiReactjsFill, RiTailwindCssFill } from "react-icons/ri";
import { FaPython } from "react-icons/fa";
import { SiJetpackcompose } from "react-icons/si";
import { ReactTyped } from "react-typed";
import profile_pic from "../../assets/abdul_white.png";

const Home = () => {
  return (
    <section
      name="Home"
      className="relative bg-white text-gray-900 py-28 px-6 md:px-16 overflow-hidden transition-colors duration-500"
    >
      {/* Background Accents */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute w-[700px] h-[700px] bg-blue-100/40 blur-[160px] top-[-250px] left-[-150px]"></div>
        <div className="absolute w-[600px] h-[600px] bg-pink-100/40 blur-[180px] bottom-[-150px] right-[-150px]"></div>
      </div>

      {/* Hero Content */}
      <div className="max-w-screen-2xl container mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Text Content */}
        <div className="md:w-1/2 space-y-6 mt-10 md:mt-20">
          <span className="text-lg text-blue-700 font-medium">👋 Welcome to my portfolio</span>

          <div className="text-3xl md:text-5xl font-bold text-gray-800 leading-snug">
            <h1>
              Hello, I'm a{" "}
              <ReactTyped
                className="text-blue-600"
                strings={["Developer", "Designer", "Programmer"]}
                typeSpeed={100}
                backSpeed={50}
                loop
              />
            </h1>
          </div>

          <p className="text-gray-600 text-base leading-relaxed">
            I'm <span className="font-semibold text-blue-700">Shaik Abdul Rahaman</span>, an MCA postgraduate
            passionate about crafting clean, user-friendly interfaces. I specialize in building modern,
            responsive web and mobile experiences using technologies like React, Tailwind, and Kotlin.
          </p>

          {/* Social Media + Skills */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 mt-8">
            {/* Social Links */}
            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-3">Connect With Me</h2>
              <div className="flex space-x-5">
                <a
                  href="https://www.linkedin.com/in/shaik-abdul-rahaman-76452b214/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 text-2xl transition-all duration-200"
                >
                  <AiFillLinkedin />
                </a>
                <a
                  href="https://www.instagram.com/__abdul.rahaman/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-500 hover:text-pink-600 text-2xl transition-all duration-200"
                >
                  <AiFillInstagram />
                </a>
                <a
                  href="https://github.com/AbdulRahamanskar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-800 hover:text-gray-900 text-2xl transition-all duration-200"
                >
                  <AiFillGithub />
                </a>
              </div>
            </div>

            {/* Current Skills */}
            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-3">Currently Working With</h2>
              <div className="flex flex-wrap gap-3 text-3xl text-blue-600">
                <AiFillHtml5 className="hover:scale-110 duration-200 cursor-pointer" />
                <RiCss3Fill className="hover:scale-110 duration-200 cursor-pointer" />
                <RiJavascriptFill className="hover:scale-110 duration-200 cursor-pointer" />
                <RiReactjsFill className="hover:scale-110 duration-200 cursor-pointer" />
                <RiTailwindCssFill className="hover:scale-110 duration-200 cursor-pointer" />
                <FaPython className="hover:scale-110 duration-200 cursor-pointer text-yellow-600" />
                <SiJetpackcompose className="hover:scale-110 duration-200 cursor-pointer text-green-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Profile Image */}
        <div className="md:w-1/2 flex justify-center md:justify-end mt-10 md:mt-0">
          <div className="relative">
            <div className="absolute inset-0 bg-blue-200/40 blur-3xl rounded-full"></div>
            <img
              src={profile_pic}
              alt="Profile"
              className="relative rounded-full w-[280px] h-[280px] md:w-[420px] md:h-[420px] shadow-lg border-4 border-white object-cover"
            />
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="mt-24 border-t border-gray-200 w-3/4 mx-auto"></div>
    </section>
  );
};

export default Home;
