import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="blobs">
                <div className="blob blob1"></div>
                <div className="blob blob2"></div>
                <div className="blob blob3"></div>           
            </div>

            <div className="hero-content">
                <h1>Hi, I'm Sumit Singh</h1>
                <p>I build websites and web applications.</p>
            </div>
        </section>
    );
};
export default Hero;