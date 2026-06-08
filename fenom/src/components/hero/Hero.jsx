// Hero.jsx

import React from 'react';
import HeroBadge from './HeroBadge';
import HeroOrb from './HeroOrb';
import HeroStats from './HeroStats';
import '../../styles/Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <HeroOrb />
      <div className="hero-inner">
        <HeroBadge />
        <h1>
          We Build Websites
          <span className="line2">That Convert.</span>
        </h1>
        <p className="hero-sub">
          Fenom Web Solutions crafts high-performance digital experiences — from landing pages to
          complex web applications — built to grow your business.
        </p>
        <div className="hero-actions">
          <a href="#contact" className="btn-primary">
            Start a Project →
          </a>
          <a href="#work" className="btn-ghost">
            View Our Work
          </a>
        </div>
        <HeroStats />
      </div>
    </section>
  );
};

export default Hero;