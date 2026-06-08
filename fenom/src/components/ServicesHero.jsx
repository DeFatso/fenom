// ServicesHero.jsx

import React from "react";
import "../styles/ServicesHero.css";

const ServicesHero = () => {
  return (
    <section className="services-hero">
      <div className="services-overlay"></div>
      
      <div className="services-hero-content">
        <div className="services-hero-text">
          <span className="services-badge">What We Offer</span>
          <h1>
            Digital Solutions That
            <br />
            Drive Results
          </h1>
          <p>
            From web development to digital strategy, we provide comprehensive 
            services that help businesses establish a powerful online presence 
            and achieve their growth goals.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ServicesHero;