import React from 'react';
import './Projects.css';
import img1 from './img1.png';
import img2 from './img2.png';
import img3 from './img3.png';

const projects = [
  {
    id: 1,
    title: 'Rock-Paper-Scissors Game',
    img: img1,
    repo: 'https://github.com/Sumonk14/Rock-paper-scissor-js',
    live: 'https://youruser.github.io/rps-demo',
    desc: 'A simple rps game built with vanilla JS.'
  },
  {
    id: 2,
    title: 'Typing-Test',
    img: img2,
    repo: 'https://github.com/Sumonk14/Typing-Test-WPM',
    live: 'https://youruser.github.io/rps-demo',
    desc: 'A Typing Test.'
  },
  {
    id: 3,
    title: 'Weather App',
    img: img3,
    repo: 'https://github.com/Sumonk14/weather-app.js',
    live: 'https://weather-demo.example.com',
    desc: 'Fetches weather from an API.'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="project-list">
        {projects.map(p => (
          <div className="project-card" key={p.id}>
            <a href={p.live || p.repo} target="_blank" rel="noopener noreferrer">
              <img src={p.img} alt={p.title} />
            </a>
            <h3>
              <a href={p.repo} target="_blank" rel="noopener noreferrer">{p.title}</a>
            </h3>
            <p>{p.desc}</p>
            <div className="project-links">
              {p.live && <a className="btn" href={p.live} target="_blank" rel="noopener noreferrer">Live</a>}
              {p.repo && <a className="btn" href={p.repo} target="_blank" rel="noopener noreferrer">Code</a>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;