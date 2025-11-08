import React from "react";
import logoDec from "../../assets/logodec.png";
import logoshopping from "../../assets/shopping.png";
import gamestash from "../../assets/GameStashBlue.png";
import cometchat from "../../assets/cometchat.png";

const Projects = () => {
  const cardItem = [
    {
      id: 1,
      logo: logoshopping,
      name: "Shopping App (Android App)",
      projectDesc:
        "An e-commerce Android app where the admin uploads products, and users can browse, select, and purchase them securely.",
      videoUrl:
        "https://www.linkedin.com/feed/update/urn:li:activity:7284792830403788800/?originTrackingId=QnlsTcVKRc%2BO8k9RSm93sQ%3D%3D",
      codeUrl: "https://github.com/AbdulRahamanskar/ShoppingUserApp",
    },
    {
      id: 2,
      logo: logoDec,
      name: "DEC Industries (Android App)",
      projectDesc:
        "A building construction app designed for clients and builders to showcase and purchase interior design solutions.",
      videoUrl:
        "https://drive.google.com/file/d/1WZrQUj15Iowj05EKwfIYdHpPzHPFjO0N/view",
      codeUrl: "https://github.com/AbdulRahamanskar/Dec-Industries-Project",
    },
    {
      id: 3,
      logo: gamestash,
      name: "GameStash (Figma Design)",
      projectDesc:
        "A futuristic gaming e-commerce UI designed in Figma with login, signup, and product listing screens.",
      videoUrl: "#",
      codeUrl:
        "https://www.figma.com/design/Mw0HuK7t6se6zGWICCamFk/GameStash-Project?node-id=0-1&t=cBWCWXBfccPEQAVT-1",
    },
    {
      id: 4,
      logo: cometchat,
      name: "Comet Chat (React Website)",
      projectDesc:
        "Converted a professional Figma design by Comet Chat into a fully responsive React website.",
      videoUrl: "https://comet-chat-puce.vercel.app/",
      codeUrl: "https://github.com/AbdulRahamanskar/CometChat",
    },
  ];

  return (
    <section
      name="Projects"
      className="relative bg-white text-gray-900 py-28 px-6 md:px-16 overflow-hidden transition-colors duration-500"
    >
      {/* Subtle Background Accent */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute w-[700px] h-[700px] bg-blue-100/40 blur-[160px] top-[-250px] left-[-150px]"></div>
        <div className="absolute w-[600px] h-[600px] bg-pink-100/40 blur-[180px] bottom-[-150px] right-[-150px]"></div>
      </div>

      {/* Section Header */}
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-800">
          Projects
        </h1>
        <p className="text-gray-500 mt-3 text-lg">
          A showcase of creativity and real-world builds 💡
        </p>
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 justify-items-center">
        {cardItem.map(({ id, logo, name, projectDesc, videoUrl, codeUrl }) => (
          <div
            key={id}
            className="bg-white border border-gray-200 rounded-2xl shadow-lg hover:shadow-xl p-6 w-[280px] h-[420px] flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-2"
          >
            {/* Logo */}
            <div className="w-[100px] h-[100px] flex items-center justify-center mb-4 bg-blue-50 rounded-full border border-blue-100 shadow-inner">
              <img
                src={logo}
                alt="Project Logo"
                className="w-[70px] h-[70px] object-contain"
              />
            </div>

            {/* Project Title */}
            <h2 className="text-xl font-semibold text-blue-700">{name}</h2>

            {/* Description */}
            <p className="text-gray-600 text-sm mt-3 leading-relaxed px-2">
              {projectDesc}
            </p>

            {/* Buttons */}
            <div className="flex gap-3 mt-auto pt-5">
              <a
                href={videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg shadow-md transition-all duration-300"
              >
                Demo
              </a>
              <a
                href={codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white text-sm font-medium px-4 py-2 rounded-lg shadow-md transition-all duration-300"
              >
                Code
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="mt-20 border-t border-gray-200 w-3/4 mx-auto"></div>
    </section>
  );
};

export default Projects;
