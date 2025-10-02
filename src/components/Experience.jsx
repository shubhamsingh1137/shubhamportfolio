import React from "react";
import backgroundVideo from "../assets/vidios/backgroundexperience.mp4";
import htmlIcon from "../assets/image/html.png";
import tailwindIcon from "../assets/image/tailwind.png";
import reactIcon from "../assets/image/react.png";
import nodeIcon from "../assets/image/nodejs.png";
import graphqlIcon from "../assets/image/figma.png";
import mongoIcon from "../assets/image/mongodb.png";
import figmaIcon from "../assets/image/framer.png";
import dribbbleIcon from "../assets/image/dribbble.png";
import ejsIcon from "../assets/image/ejs.png";
import expressIcon from "../assets/image/express.png";

const Experience = () => {
  const experiences = [
    {
      company: "Freelancing",
      role: "Frontend Developer",
      duration: "2025 – Present",
    },
    {
      company: "PNS Automation",
      role: "Project Engineer",
      duration: "2018 – 2024",
    },
    {
      company: "Sai-Infra Pvt. Ltd.",
      role: "Microwave Engineer",
      duration: "2017 – 2018",
    },
  ];

  const techs = [
    { icon: htmlIcon, label: "HTML" },
    { icon: tailwindIcon, label: "Tailwind" },
    { icon: reactIcon, label: "React" },
    { icon: nodeIcon, label: "Node js" },
    { icon: graphqlIcon, label: "GraphQL" },
    { icon: mongoIcon, label: "MongoDB" },
    { icon: figmaIcon, label: "Figma" },
    { icon: dribbbleIcon, label: "Dribble" },
    { icon: ejsIcon, label: "Ejs" },
    { icon: expressIcon, label: "Express js" },
  ];

  return (
    <section className="relative text-white min-h-screen overflow-hidden ">
      <div className="w-full h-full py-16 px-4 sm:px-10 md:px-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-purple-600 mb-12 w-fit mx-auto relative group">
            Experience
            <span className="absolute left-0 bottom-0 w-0 h-1 bg-purple-600 transition-all duration-500 group-hover:w-full"></span>
          </h2>

          {/* Two-column layout */}
          <div className="flex flex-col md:flex-row gap-10">
            {/* Left side: Experience list */}
            <div className="w-full md:w-1/2 space-y-10">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className="bg-zinc-900/80 border border-gray-700 p-6 rounded-xl shadow-md hover:shadow-purple-500/30 transition-all duration-300"
                >
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-3">
                    <h3 className="text-xl md:text-2xl font-semibold text-purple-300">
                      {exp.role}
                    </h3>
                    <span className="text-sm text-gray-400 mt-1 md:mt-0">
                      {exp.duration}
                    </span>
                  </div>
                  <p className="text-gray-300 font-medium mb-2">
                    {exp.company}
                  </p>
                </div>
              ))}
            </div>

            {/* Right side: Tech Stack */}
            <div className="w-full md:w-1/2">
              <div className="bg-[#3C3C43] p-6 rounded-2xl shadow-2xl border border-purple-900">
                <div className="grid grid-cols-3 gap-6 justify-items-center">
                  {techs.map((tech, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-center text-white hover:scale-105 transition-transform duration-300"
                    >
                      <div className="bg-[#1e293b] p-4 rounded-full shadow-lg mb-2 border border-gray-700">
                        <img
                          src={tech.icon}
                          alt={tech.label}
                          className="w-10 h-10 object-contain"
                        />
                      </div>
                      <span className="text-sm">{tech.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
