import React from 'react';
import './Navbar.css';

const Navbar = () => {
    return (
        <header className="navbar">
            <div className="nav-container">
                <div className="logo">Sumit Singh</div>
                    <nav className="nav-links">
                        <a href="#about">About</a>
                        <a href="#projects">Projects</a>
                        <a href="#contact">Contact</a>
                    </nav>
            </div>
        </header>       
    );
};

export default Navbar;