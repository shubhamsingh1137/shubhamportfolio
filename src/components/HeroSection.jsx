import React from "react";
import { motion } from "framer-motion";
import Spline from "@splinetool/react-spline";
import Typewriter from "typewriter-effect";
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import resume from "../assets/pdf/SHUBHAM SINGH  Resume.pdf";
const HeroSection = () => {
  return (
    <section className="min-h-screen  flex flex-col-reverse lg:flex-row items-center justify-between px-4 sm:px-6 md:px-10 lg:px-24 py-10 gap-y-12 lg:gap-y-0 overflow-hidden">
      {/* Left Section */}
      <div className="w-full lg:w-1/2 z-40 text-center lg:text-left">
        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 40,
            damping: 25,
            delay: 0.5,
            duration: 1.2,
          }}
          className="text-4xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-[#6B4C3F] mb-6 leading-tight"
        >
          Building Fast <br />
          Reliable Result
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 40,
            damping: 25,
            delay: 1,
            duration: 1.2,
          }}
          className="text-sm sm:text-base md:text-lg lg:text-2xl font-semibold bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent max-w-2xl mx-auto lg:mx-0"
        >
          Hi, I'm Shubham Singh
          <span className="block mt-3 text-xs sm:text-sm md:text-base lg:text-2xl font-medium bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 bg-clip-text text-transparent">
            <Typewriter
              options={{
                strings: [
                  "a Frontend Engineer",
                  "make responsive websites",
                  "build user-friendly UIs",
                  "using React",
                  "using Tailwind CSS",
                  "using JavaScript",
                  "create animated websites",
                ],
                autoStart: true,
                loop: true,
                deleteSpeed: 40,
                delay: 60,
              }}
            />
          </span>
          <span className="block mt-3 text-xs sm:text-sm md:text-base lg:text-xl font-medium bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
            a passionate Frontend Developer with a background in Electronics and
            Communication Engineering
          </span>
          <div className="w-full flex justify-center mt-4 px-4 lg:-ml-20">
            <a
              href={resume}
              download="Shubham_Singh_Resume.pdf"
              className="flex items-center gap-2 px-4 py-2 sm:px-6 sm:py-2.5 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white text-sm sm:text-base font-semibold rounded-full shadow-md hover:scale-105 transition-transform duration-300 text-center"
            >
              Download Resume
              <FaRegArrowAltCircleRight className="text-lg sm:text-xl" />
            </a>
          </div>
        </motion.p>
      </div>

      {/* Right Section - Fully Responsive Spline */}
      <div className="w-full flex justify-center items-center overflow-hidden">
        <div className="w-[230px] h-[230px] sm:w-[300px] sm:h-[300px] md:w-[400px] md:h-[400px] lg:w-full lg:h-[600px] xl:h-[650px]">
          <Spline scene="https://prod.spline.design/W7cKRHGfOIqgXC-Q/scene.splinecode" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
