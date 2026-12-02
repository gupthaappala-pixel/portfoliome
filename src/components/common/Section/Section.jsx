import React from 'react';
import './Section.css';

export const Section = ({ id, children, className = '', ...props }) => {
  return (
    <section
      id={id}
      className={`section-wrapper bg-transparent relative z-10 py-24 sm:py-32 ${className}`}
      {...props}
    >
      {children}
    </section>
  );
};

export default Section;
