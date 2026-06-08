// TestimonialsSection.jsx

import React from 'react';
import TestimonialsGrid from './TestimonialsGrid';
import '../../styles/Testimonials.css';

const TestimonialsSection = () => {
  return (
    <section id="testimonials">
      <div className="reveal">
        <div className="section-label">What Clients Say</div>
        <h2>Trusted by Real Businesses</h2>
        <p className="section-sub">
          We measure success by the growth our clients see after working with us.
        </p>
      </div>
      <TestimonialsGrid />
    </section>
  );
};

export default TestimonialsSection;