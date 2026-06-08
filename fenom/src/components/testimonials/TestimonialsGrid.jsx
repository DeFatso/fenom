// TestimonialsGrid.jsx

import React from 'react';
import TestimonialCard from './TestimonialCard';

const TestimonialsGrid = () => {
  const testimonials = [
    {
      stars: 5,
      text: "Fenom completely transformed our online store. Sales jumped 180% in the first quarter after the redesign. They understood our brand better than any agency we'd worked with before.",
      author: "Tanaka Nomvete",
      role: "CEO, Luxe Botanicals",
      initials: "TN",
      color: "var(--accent)"
    },
    {
      stars: 5,
      text: "Delivered exactly on time, on budget, and went above and beyond with performance tuning. Our site now scores 98 on Google PageSpeed. The team is incredibly professional.",
      author: "Kemi Adewale",
      role: "Founder, FlowDesk",
      initials: "KM",
      color: "var(--accent2)"
    },
    {
      stars: 5,
      text: "The design they created for us won a regional digital design award. Clients constantly compliment our website. Fenom is the only web team I'll ever recommend.",
      author: "James Morrow",
      role: "Principal, Morrow Architecture",
      initials: "JM",
      color: "var(--accent3)"
    }
  ];

  return (
    <div className="testimonials-grid reveal">
      {testimonials.map((testimonial, index) => (
        <TestimonialCard key={index} {...testimonial} />
      ))}
    </div>
  );
};

export default TestimonialsGrid;