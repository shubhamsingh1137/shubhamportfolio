import React from "react";
import backgroundVideo from "../assets/vidios/backgroundexperience.mp4";

const Background = () => {
  return (
    <video
      className="fixed top-0 left-0 w-full h-full object-cover -z-50"
      src={backgroundVideo}
      autoPlay
      muted
      loop
      playsInline
    />
  );
};

export default Background;
