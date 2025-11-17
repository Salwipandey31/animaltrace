import React from "react";
import "./Hero.css";
import bgImage from "../assets/hero1.jpg"; // replace with your image
//import logo from "../assets/logo.png"; // your white logo

const Hero = () => {
  return (
    <section
      className="hero-section"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="hero-overlay"></div>

      

      {/* Center Content */}
      <div className="hero-content">
        <h1>Be part of the pack<br />and create a safer<br />world for animals</h1>
        <p>
          Every life deserves compassion. Your support<br />
          will help us advocate for the voiceless.
        </p>
      </div>
    </section>
  );
};

export default Hero;
