// CTASection.jsx

import React from 'react';
import '../../styles/CTA.css';

const CTASection = () => {
  return (
    <div className="cta-section" id="contact">
      <div className="cta-box reveal">
        <div className="section-label" style={{ marginBottom: '1.5rem' }}>
          Ready to Build?
        </div>
        <h2>
          Let's Create Something
          <br />
          Remarkable Together
        </h2>
        <p>
          Tell us about your project and we'll get back to you within 24 hours with a free consultation.
        </p>
        <div className="cta-actions">
          <a href="mailto:hello@fenomweb.com" className="btn-primary">
            hello@fenomweb.com →
          </a>
          <a href="tel:+1234567890" className="btn-ghost">
            Book a Call
          </a>
        </div>
      </div>
    </div>
  );
};

export default CTASection;