import React from 'react';
import './Contact.css';

const Contact = () => {
    return (
        <section id ="contact" className="contact">
            <h2>Contact</h2>
            <p>If you'd like to connect or work together, just drop me a line!</p>

            <a href ="singh2sumit@14gamil.com" className="email-button">
                Say Hello
            </a>

            <div className="socail-links">
                <a href="https://github.com/Sumonk14">Github</a><br></br>
                <br></br>
                <a href="https://www.linkedin.com/in/sumit2singh/" target="_blank">LinkdinIn</a>
            </div>
        </section>
    );
};

export default Contact;