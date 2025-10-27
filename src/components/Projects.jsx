import React from 'react';
import './Projects.css';
import img1 from './img1.png';
import img2 from './img2.png';
import img3 from './img3.png';

const Projects = () => {
    return (
        <section id="projects" className="projects">
            <h2>Projects</h2>
            <div className="project-list">
                <div className="project-card">
                    <h3>Rock-Paper-Scissors Game</h3>
                    <img src={img1} alt="Project" />
                    <p>Coming soon...</p>
                </div>
                <div className="project-card">
                    <h3>Sliders App</h3>
                    <img src={img2} alt="Project" />
                    <p>Coming soon...</p>
                </div>
                <div className="project-card">
                    <h3>Weather App</h3>
                    <img src={img3} alt="Project" />
                    <p>Coming soon...</p>
                </div>
            </div>
        </section>
    );
};

export default Projects;