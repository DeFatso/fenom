// Home.jsx

import React, { useEffect } from 'react';
import Layout from '../components/layout/Layout';
import Hero from '../components/hero/Hero';
import Marquee from '../components/marquee/Marquee';
import ServicesSection from '../components/services/ServicesSection';
import ProcessSection from '../components/process/ProcessSection';
import PortfolioSection from '../components/portfolio/PortfolioSection';
import TestimonialsSection from '../components/testimonials/TestimonialsSection';
import CTASection from '../components/cta/CTASection';

const Home = () => {
  useEffect(() => {
    // Scroll reveal observer
    const revealEls = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 80);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <Layout>
      <Hero />
      <Marquee />
      <ServicesSection />
      <ProcessSection />
      <PortfolioSection />
      <TestimonialsSection />
      <CTASection />
    </Layout>
  );
};

export default Home;