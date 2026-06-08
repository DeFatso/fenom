// ServicesCTA.jsx

import React from 'react';

const ServicesCTA = () => {
  return (
    <section className="services-cta">
      <div className="services-cta-container">
        <div className="services-cta-content">
          <h2>Ready to Start Your Project?</h2>
          <p>
            Let's discuss your ideas and create something amazing together.
            Get a free consultation and quote today.
          </p>
          <div className="services-cta-buttons">
            <a href="/#contact" className="btn-primary">Get a Free Quote</a>
            <a href="/#work" className="btn-ghost">View Our Work</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesCTA;