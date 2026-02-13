import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  bgColor?: string;
  id?: string;
}

const Section: React.FC<SectionProps> = ({ children, className = '', bgColor = 'bg-transparent', id }) => {
  return (
    <section id={id} className={`w-full py-16 px-6 md:py-24 md:px-12 ${bgColor} ${className}`}>
      <div className="max-w-4xl mx-auto">
        {children}
      </div>
    </section>
  );
};

export default Section;