import React from 'react';
import man from '../../assets/WhatsApp Image 2025-09-19 at 22.24.01_a6d0877e.jpg';
import './About.css';
import { FaHtml5, FaNode, FaReact } from 'react-icons/fa';
import { DiMongodb } from 'react-icons/di';
import { SiTailwindcss } from 'react-icons/si';

const About = () => {
  return (
    <section className="about-section" id="about">
      {/* Main about container with image and content side by side */}
      <div className="about">
        {/* Left side - Profile image */}
        <div className="about_left">
          <div className="image-container">
            <img src={man} alt="Eniola Coker - Fullstack Developer" />
          </div>
        </div>

        {/* Right side - About content and skills */}
        <div className="about_right">
          {/* Section title */}
          <h2>About Me</h2>
          
          {/* Personal introduction */}
          <h3>I'm Eniola Coker, A Fullstack Developer</h3>
          
          {/* Professional background */}
          <div className="about-text">
            <p>
              As a passionate Fullstack Developer, I specialize in creating scalable web applications 
              that deliver exceptional user experiences. With a strong foundation in both frontend and 
              backend technologies, I love transforming ideas into functional, beautiful digital products.
            </p>
            
            <p>
              My journey in web development began with a curiosity for how websites work under the hood. 
              Today, I thrive on solving complex problems and building solutions that make a real impact. 
              When I'm not coding, you'll find me exploring new technologies or contributing to open-source projects.
            </p>
          </div>

          {/* Call-to-action button */}
          <button className="contact-btn">Let's Connect</button>

          {/* Skills showcase */}
          <div className="skills-section">
            <h4>Tech Stack</h4>
            <div className="skills-container">
              <div className="skill-item">
                <FaReact className="skill-icon" title="React.js" />
                <span>React.js</span>
              </div>
              <div className="skill-item">
                <FaNode className="skill-icon" title="Node.js" />
                <span>Node.js</span>
              </div>
              <div className="skill-item">
                <DiMongodb className="skill-icon" title="MongoDB" />
                <span>MongoDB</span>
              </div>
              <div className="skill-item">
                <SiTailwindcss className="skill-icon" title="Tailwind CSS" />
                <span>Tailwind CSS</span>
              </div>
              <div className="skill-item">
                <FaHtml5 className="skill-icon" title="HTML5" />
                <span>HTML5</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;