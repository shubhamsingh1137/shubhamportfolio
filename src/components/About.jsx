import React from "react";
import aboutVideo from "../assets/vidios/about1.mp4";

const About = () => {
  return (
    <section className=" text-white py-12 px-4 sm:px-8 lg:px-20 min-h-screen flex flex-col items-center justify-start">
      {/* VIDEO SECTION */}
      <div className="w-full max-w-6xl relative z-10 mb-[-50px]">
        <video
          className="w-full rounded-2xl shadow-2xl border-2 border-purple-700"
          src={aboutVideo}
          autoPlay
          muted
          loop
        />
      </div>

      {/* ABOUT BOX SECTION */}
      <div className="bg-zinc-900/90 backdrop-blur-sm border border-gray-700 p-6 sm:p-10 rounded-2xl shadow-xl max-w-4xl w-full relative z-20 mt-[-30px]">
        <div className="text-center">
          <h2 className="relative inline-block text-3xl sm:text-4xl font-bold text-purple-600 mb-6 group">
            About Me
            <span className="absolute left-0 bottom-0 w-0 h-1 bg-purple-600 transition-all duration-500 group-hover:w-full"></span>
          </h2>
        </div>
        <p className="text-base sm:text-lg leading-relaxed text-gray-300 mb-4">
          I’m{" "}
          <span className="text-purple-400 font-semibold">Shubham Singh</span>,
          a{" "}
          <span className="text-purple-400 font-semibold">
            Frontend Software Engineer
          </span>{" "}
          and{" "}
          <span className="text-purple-400 font-semibold">
            Electronics & Communication Engineer
          </span>
          . I love building clean, responsive, and interactive user interfaces
          with React.js and Tailwind CSS.
        </p>

        <p className="text-sm sm:text-base text-gray-400 mb-6">
          My journey started in embedded systems and automation using PLCs and
          sensors. Later, I transitioned into full-time frontend development,
          combining both hardware and software skills.
        </p>

        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-gray-300">
          <li>Built dashboards, blogs, and filterable product catalogs</li>
          <li>Implemented OTP-based login, token auth, and secure APIs</li>
          <li>Used Git & GitHub for version control and collaboration</li>
          <li>Passionate about clean code and user-centric design</li>
        </ul>
      </div>
    </section>
  );
};

export default About;
