import React from "react";
import Background from "../components/Background";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import About from "../components/About";
import Experience from "../components/Experience";
import Project from "../components/Project";
import { motion } from "framer-motion";

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};

const Home = () => {
  return (
    <div className="relative z-10 text-white">
      <Background />
      <Header />

      {/* Hero Section */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        variants={sectionVariants}
      >
        <HeroSection />
      </motion.div>

      {/* About Section */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        variants={sectionVariants}
      >
        <About />
      </motion.div>

      {/* Experience Section */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        variants={sectionVariants}
      >
        <Experience />
      </motion.div>

      {/* Project Section */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        variants={sectionVariants}
      >
        <Project />
      </motion.div>
    </div>
  );
};

export default Home;
