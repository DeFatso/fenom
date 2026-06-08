// ServicesGrid.jsx

import React from "react";
import "../styles/ServicesGrid.css";

const ServicesGrid = () => {
  const services = [
    {
      id: 1,
      icon: "🌐",
      title: "Web Development",
      description: "Custom websites built with modern technologies that are fast, secure, and responsive across all devices.",
      features: ["React/Vue/Angular", "Node.js/PHP", "Responsive Design", "CMS Integration"]
    },
    {
      id: 2,
      icon: "📱",
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications that deliver seamless user experiences on iOS and Android.",
      features: ["React Native", "Flutter", "iOS & Android", "App Store Deployment"]
    },
    {
      id: 3,
      icon: "🛒",
      title: "E-Commerce Solutions",
      description: "Powerful online stores with secure payment gateways, inventory management, and analytics.",
      features: ["Shopify", "WooCommerce", "Custom Carts", "Payment Integration"]
    },
    {
      id: 4,
      icon: "🎨",
      title: "UI/UX Design",
      description: "User-centered design that creates intuitive, engaging, and beautiful digital experiences.",
      features: ["Wireframing", "Prototyping", "User Testing", "Design Systems"]
    },
    {
      id: 5,
      icon: "📈",
      title: "Digital Marketing",
      description: "Data-driven marketing strategies that increase visibility, engagement, and conversions.",
      features: ["SEO Optimization", "Social Media", "Email Marketing", "Analytics"]
    },
    {
      id: 6,
      icon: "⚡",
      title: "Performance Optimization",
      description: "Speed and performance tuning to ensure your website loads fast and ranks higher.",
      features: ["Speed Optimization", "Code Minification", "CDN Setup", "Caching Strategies"]
    }
  ];

  return (
    <section className="services-grid-section">
      <div className="services-grid-container">
        <div className="services-grid-header">
          <span className="services-section-tag">Our Expertise</span>
          <h2>Comprehensive Digital Services</h2>
          <p>End-to-end solutions tailored to your business needs</p>
        </div>
        
        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service-features">
                {service.features.map((feature, idx) => (
                  <span key={idx} className="feature-tag">{feature}</span>
                ))}
              </div>
              <a href="#contact" className="service-link">Learn More →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;