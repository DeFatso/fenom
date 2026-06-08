// ServicesPage.jsx

import React, { useEffect } from 'react';
import Layout from '../components/layout/Layout';
import ServicesHero from '../components/services/ServicesHero';
import ServicesGrid from '../components/services/ServicesGrid';
import ServicesProcess from '../components/services/ServicesProcess';
import ServicesWhyChoose from '../components/services/ServicesWhyChoose';
import ServicesCTA from '../components/services/ServicesCTA';

const ServicesPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    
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
      <ServicesHero />
      <ServicesGrid />
      <ServicesProcess />
      <ServicesWhyChoose />
      <ServicesCTA />
    </Layout>
  );
};

export default ServicesPage;