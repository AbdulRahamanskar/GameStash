import React from "react";
import experienceData from "./experienceData.json";

const Experience = () => {
  return (
    <section
      name="Experience"
      className="relative bg-white text-gray-900 py-28 px-6 md:px-16 overflow-hidden transition-colors duration-500"
    >
      {/* Soft Background Accent (very light) */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute w-[700px] h-[700px] bg-blue-100/40 blur-[160px] top-[-250px] left-[-150px]"></div>
        <div className="absolute w-[600px] h-[600px] bg-pink-100/40 blur-[180px] bottom-[-150px] right-[-150px]"></div>
      </div>

      {/* Header */}
      <div className="relative z-10 text-center mb-24">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-800">
          Experience
        </h1>
        <p className="text-gray-500 mt-3 text-lg">
          Crafted in code. Forged in creativity. ⚙️
        </p>
      </div>

      {/* Timeline Spine */}
      <div className="relative max-w-5xl mx-auto before:content-[''] before:absolute before:top-0 before:left-1/2 before:-translate-x-1/2 before:w-[3px] before:h-full before:bg-gray-300 before:rounded-full">
        {experienceData.map((exp, i) => (
          <div
            key={i}
            className={`relative flex flex-col md:flex-row items-center mb-28 ${
              i % 2 === 0 ? "md:flex-row-reverse" : ""
            }`}
          >
            {/* Node */}
            <div className="absolute left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-blue-500 shadow-md border-4 border-white"></div>

            {/* Experience Card */}
            <div
              className={`relative w-full md:w-[45%] bg-white border border-gray-200 rounded-2xl shadow-lg 
              p-8 hover:-translate-y-2 hover:shadow-xl transition-all duration-300
              ${
                i % 2 === 0
                  ? "md:mr-auto md:ml-0 md:text-right"
                  : "md:ml-auto md:mr-0 md:text-left"
              }`}
            >
              <div className="relative z-10">
                <h2 className="text-2xl font-bold text-blue-700">
                  {exp.company}
                </h2>
                <h3 className="text-lg font-semibold text-gray-800 mt-1">
                  {exp.role}
                </h3>
                <p className="text-gray-500 italic text-sm mt-1">{exp.date}</p>
                <p className="text-gray-600 mt-4 leading-relaxed">
                  {exp.desc}
                </p>

                {/* Tech Tags */}
                <div
                  className={`flex flex-wrap gap-2 mt-5 ${
                    i % 2 === 0 ? "justify-end" : "justify-start"
                  }`}
                >
                  {exp.tech.map((t, j) => (
                    <span
                      key={j}
                      className="text-xs md:text-sm px-3 py-1.5 rounded-full font-medium bg-blue-100 text-blue-700 border border-blue-200 hover:bg-blue-200 transition-all duration-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="mt-20 border-t border-gray-200 w-3/4 mx-auto"></div>
    </section>
  );
};

export default Experience;
