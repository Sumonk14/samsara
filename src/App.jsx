import React from 'react';
import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import About from './Sections/About';

function App() {
 
  return (
    <>
      <Navbar />       
      <main>
        <section id="about" className="main-section"> 
          <Hero /> 
          <About />
        </section>
        <section id="projects" className="main-section">
           <Projects />
        </section>
        <section id="contact" className="main-section">
          <Contact />
        </section>
        <Footer />
      </main>
    </>

  );
}

export default App;
