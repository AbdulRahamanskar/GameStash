import React from "react";
import { BookOpen, GraduationCap, Rocket } from "lucide-react";

const About = () => {
  return (
    <section
      name="About"
      className="relative bg-white text-gray-900 py-28 px-6 md:px-16 overflow-hidden transition-colors duration-500"
    >
      {/* Soft Background Accent */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute w-[700px] h-[700px] bg-blue-100/40 blur-[160px] top-[-250px] left-[-150px]"></div>
        <div className="absolute w-[600px] h-[600px] bg-pink-100/40 blur-[180px] bottom-[-150px] right-[-150px]"></div>
      </div>

      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-800">
          About Me
        </h1>
        <p className="text-gray-500 mt-3 text-lg">
          A passionate developer and designer, shaping digital experiences ✨
        </p>
      </div>

      {/* Introduction */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <p className="text-gray-700 text-base leading-relaxed">
          I'm <span className="font-semibold text-blue-700">Shaik Abdul Rahaman</span>, 
          an MCA postgraduate with strong skills in{" "}
          <span className="font-medium text-blue-700">
            frontend and Android development
          </span>. I’m passionate about crafting clean, user-friendly, and
          engaging interfaces while continuously learning new technologies to
          grow in a dynamic environment.
        </p>
      </div>

      {/* Education Section */}
      <h2 className="text-3xl font-semibold text-blue-700 mb-8 flex items-center gap-2">
        <GraduationCap className="w-7 h-7 text-blue-600" />
        Education
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        {[
          {
            title: "Aurora's PG College",
            desc: "MCA (2022 – 2024)",
          },
          {
            title: "Bhavan's Vivekananda College",
            desc: "B.Sc Computer Science (MPCs) (2018 – 2021)",
          },
          {
            title: "Narayana Jr College, Kuntloor",
            desc: "Intermediate (MPC) (2016 – 2018)",
          },
          {
            title: "Kendriya Vidyalaya, Tirumalagiri",
            desc: "10th (CBSE) (2015 – 2016)",
          },
        ].map((edu, index) => (
          <div
            key={index}
            className="p-6 bg-white border border-gray-200 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <h3 className="text-lg font-semibold text-gray-800">
              {edu.title}
            </h3>
            <p className="text-sm text-gray-600 mt-1">{edu.desc}</p>
          </div>
        ))}
      </div>

      {/* Skills Section */}
      <h2 className="text-3xl font-semibold text-blue-700 mb-8 flex items-center gap-2">
        <Rocket className="w-7 h-7 text-blue-600" />
        Skills
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {[
          {
            title: "Frontend Development",
            desc: "HTML, CSS, JavaScript, Tailwind CSS, React",
          },
          {
            title: "Android Development",
            desc: "Kotlin, Jetpack Compose, XML",
          },
          {
            title: "Designing",
            desc: "Figma Tool",
          },
          {
            title: "Programming Languages",
            desc: "Python, Kotlin, JavaScript",
          },
          {
            title: "Databases",
            desc: "SQL",
          },
        ].map((skill, index) => (
          <div
            key={index}
            className="p-6 bg-white border border-gray-200 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <h3 className="text-lg font-semibold text-gray-800">
              {skill.title}
            </h3>
            <p className="text-sm text-gray-600 mt-1">{skill.desc}</p>
          </div>
        ))}
      </div>

      {/* Courses Section */}
      <h2 className="text-3xl font-semibold text-blue-700 mb-8 flex items-center gap-2">
        <BookOpen className="w-7 h-7 text-blue-600" />
        Courses
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          {
            title: "Android Development",
            desc: "Trained in Android development from Neat Roots.",
          },
          {
            title: "Web Development",
            desc: "Self-taught through building and experimenting.",
          },
          {
            title: "Python",
            desc: "Completed Python programming course on Udemy.",
          },
          {
            title: "Designing for Web & Mobile",
            desc: "Self-learned designing skills using Figma.",
          },
        ].map((course, index) => (
          <div
            key={index}
            className="p-6 bg-white border border-gray-200 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <h3 className="text-lg font-semibold text-gray-800">
              {course.title}
            </h3>
            <p className="text-sm text-gray-600 mt-1">{course.desc}</p>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="mt-20 border-t border-gray-200 w-3/4 mx-auto"></div>
    </section>
  );
};

export default About;
