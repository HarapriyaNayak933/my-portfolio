// src/components/Hero.js
import React from "react";
import { FaReact, FaNodeJs, FaAws } from "react-icons/fa";
import { SiMongodb, SiExpress } from "react-icons/si";
import "./Hero.css";

function Hero() {
  return (
    <div className="hero-container">
      <h1>Harapriya Nayak</h1>
      <p className="subtitle">
        Full Stack Developer • MERN Stack • Java Developer
      </p>

      <div className="tech-icons">
        <FaReact />
        <FaNodeJs />
        <SiExpress />
        <SiMongodb />
        <FaAws />
      </div>
    </div>
  );
}

export default Hero;
