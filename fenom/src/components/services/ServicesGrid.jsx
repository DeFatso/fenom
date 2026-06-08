// ServicesGrid.jsx

import React from 'react';
import ServiceCard from './ServiceCard';

const ServicesGrid = () => {
  const services = [
    { icon: "🎨", title: "UI/UX Design", description: "Intuitive, beautiful interfaces designed to guide your users toward conversion — backed by research and tested with real data." },
    { icon: "⚡", title: "Web Development", description: "Clean, scalable code built with modern frameworks. Fast load times, accessible markup, and rock-solid reliability." },
    { icon: "🛒", title: "E-Commerce", description: "Shopify, WooCommerce, and custom storefronts that turn browsers into buyers with optimized checkout experiences." },
    { icon: "📈", title: "SEO & Performance", description: "Technical SEO, Core Web Vitals optimization, and speed improvements that boost rankings and keep visitors engaged." },
    { icon: "📱", title: "Mobile-First Build", description: "Every site we build is responsive by default — designed for thumbs first, perfected for every screen after." },
    { icon: "🔧", title: "Support & Maintenance", description: "Ongoing care plans to keep your site secure, updated, and performing. We're your long-term digital partner." }
  ];

  return (
    <div className="services-grid reveal">
      {services.map((service, index) => (
        <ServiceCard key={index} {...service} />
      ))}
    </div>
  );
};

export default ServicesGrid;