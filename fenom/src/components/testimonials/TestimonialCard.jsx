// TestimonialCard.jsx

import React from 'react';

const TestimonialCard = ({ stars, text, author, role, initials, color }) => {
  return (
    <div className="testimonial">
      <div className="stars">{'★'.repeat(stars)}</div>
      <p>{text}</p>
      <div className="testimonial-author">
        <div className="author-avatar" style={{ background: color }}>
          {initials}
        </div>
        <div>
          <div className="author-name">{author}</div>
          <div className="author-role">{role}</div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;