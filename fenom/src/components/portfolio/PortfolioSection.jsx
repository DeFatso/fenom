// PortfolioSection.jsx

import React from 'react';
import PortfolioGrid from './PortfolioGrid';
import '../../styles/Portfolio.css';

const PortfolioSection = () => {
  return (
    <section id="work">
      <div className="reveal">
        <div className="section-label">Our Work</div>
        <h2>Recent Projects</h2>
        <p className="section-sub">
          A selection of sites and apps we've built for ambitious businesses.
        </p>
      </div>
      <PortfolioGrid />
    </section>
  );
};

export default PortfolioSection;