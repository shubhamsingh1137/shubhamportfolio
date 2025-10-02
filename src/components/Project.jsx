import React from "react";
import { motion, useAnimation } from "framer-motion";
import project1 from "../assets/image/project1.PNG";
import project2 from "../assets/image/project2.PNG";
import project3 from "../assets/image/project3.PNG";

const projects = [
  {
    id: 1,
    title: "PNS Automation Website",
    image: project1,
    link: "https://pnsaautomation.com",
  },
  {
    id: 2,
    title: "Swami Abhyanand Website",
    image: project2,
    link: "https://swamiabhyanand.com",
  },
  {
    id: 3,
    title: "Open Library Clone",
    image: project3,
    link: "https://openlibrary.org",
  },
];

const Project = () => {
  const controls = useAnimation();

  // function to start marquee animation
  const startAnimation = () => {
    controls.start({
      x: ["0%", "-100%"],
      transition: {
        ease: "linear",
        duration: 20,
        repeat: Infinity,
      },
    });
  };

  React.useEffect(() => {
    startAnimation();
  }, []);

  return (
    <div className="py-12 px-6 lg:px-20 overflow-hidden">
      <h2 className="text-3xl sm:text-4xl font-bold text-center text-purple-600 mb-12 w-fit mx-auto relative group">
        My Projects
        <span className="absolute left-0 bottom-0 w-0 h-1 bg-purple-600 transition-all duration-500 group-hover:w-full"></span>
      </h2>

      {/* Wrapper */}
      <div
        className="relative w-full overflow-hidden"
        onMouseEnter={() => controls.stop()} // pause
        onMouseLeave={() => startAnimation()} // resume
      >
        <motion.div className="flex gap-8" animate={controls}>
          {[...projects, ...projects].map((project, index) => (
            <motion.div
              key={index}
              className="min-w-[300px] bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
              whileHover={{
                scale: 1.05,
                rotateY: 8,
                boxShadow: "0px 10px 30px rgba(0,0,0,0.3)",
              }}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-56 object-cover"
              />
              <div className="p-5 flex flex-col justify-between">
                <h2 className="text-lg font-semibold text-gray-800 mb-3">
                  {project.title}
                </h2>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-indigo-600 text-white text-center py-2 px-4 rounded-lg hover:bg-indigo-700 transition duration-300"
                >
                  View Project
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Project;
