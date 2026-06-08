// ServicesSection.jsx

import React from 'react';
import ServicesGrid from './ServicesGrid';
import '../../styles/Services.css';

const ServicesSection = () => {
  return (
    <section id="services">
      <div className="reveal">
        <div className="section-label">What We Do</div>
        <h2>Full-Stack Web Services</h2>
        <p className="section-sub">
          From concept to launch, we handle every layer of your web presence with precision and craft.
        </p>
      </div>
      <ServicesGrid />
    </section>
  );
};

export default ServicesSection;