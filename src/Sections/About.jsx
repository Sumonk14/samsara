import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="blobs">
                <div className="blob blob1"></div>
                <div className="blob blob2"></div>
                <div className="blob blob3"></div>           
      </div>
      <h2>About Me</h2>
      <p>
        Hello! I’m a passionate web developer who enjoys building clean, modern, and functional web experiences. 
        I started my journey with HTML and CSS and quickly fell in love with JavaScript and React. I’m currently 
        focused on learning full-stack development and turning ideas into working products.
      </p>
      <p>
        Apart from coding, I enjoy exploring new tech, occasionally designing UI in Figma, and constantly trying to 
        push my limits as a developer. My goal is to grow as a problem-solver and contribute to meaningful projects.
      </p>

      <div className="blobs">
                <div className="blob blob1"></div>
                <div className="blob blob2"></div>
                <div className="blob blob3"></div>           
      </div>
    </section>
  );
};

export default About;
