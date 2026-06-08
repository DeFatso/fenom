// AboutHero.jsx

import "react";
import "../styles/AboutHero.css";

const AboutHero = () => {
  return (
    <section className="about-hero">
      <div className="about-overlay"></div>
      
      <div className="about-hero-content">
        <div className="about-hero-text">
          <span className="about-badge">Who We Are</span>
          <h1>
            Crafting Digital Excellence
            <br />
            Since 2018
          </h1>
          <p>
            Fenom Web Solutions is a forward-thinking digital agency dedicated 
            to helping businesses establish powerful online presences through 
            innovative web design, development, and strategic digital solutions.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;