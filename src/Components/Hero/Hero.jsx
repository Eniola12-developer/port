import React from 'react';
import './Hero.css';
import man from '../../assets/WhatsApp Image 2025-09-19 at 22.24.01_a6d0877e.jpg';
import { FaStarOfLife } from 'react-icons/fa6';
import { GiBeveledStar, GiFallingStar, GiFlatStar } from 'react-icons/gi';
import { MdStar, MdStarHalf } from 'react-icons/md';

const Hero = () => {
  return (
    <section className="hero-section">
      {/* Main hero container with content and image side by side */}
      <div className="hero">
        {/* Left side - Text content and call-to-action */}
        <div className="hero_content">
          {/* Name heading */}
          <h1>I'm Eniola Coker</h1>
          
          {/* Profession title */}
          <h2>A Fullstack Developer</h2>
          
          {/* Professional description */}
          <p>
            I craft beautiful, functional web applications with clean code and modern technologies. 
            Passionate about turning complex problems into intuitive user experiences.
          </p>
          
          {/* Call-to-action button */}
          <button>Hit Me Up</button>
        </div>

        {/* Right side - Profile image */}
        <div className="hero_img">
          <img src={man} alt="Eniola Coker - Fullstack Developer" />
        </div>

        {/* Animated decorative icons floating around */}
        <div className="icons">
          <FaStarOfLife className="one" />
          <GiBeveledStar className="two" />
          <GiFallingStar className="three" />
          <GiFlatStar className="four" />
          <MdStar className="five" />
          <MdStarHalf className="six" />
        </div>
      </div>
    </section>
  );
};

export default Hero;