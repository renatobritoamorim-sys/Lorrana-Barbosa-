import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FaqItem } from '../types';

interface AccordionProps {
  items: FaqItem[];
}

const Accordion: React.FC<AccordionProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      {items.map((item, index) => (
        <div key={index} className="bg-lb-light/50 backdrop-blur-sm rounded-xl border border-lb-divider overflow-hidden transition-all duration-300">
          <button
            onClick={() => toggle(index)}
            className="w-full px-6 py-5 flex justify-between items-center text-left focus:outline-none"
          >
            <span className="font-serif font-semibold text-lb-text text-lg pr-4">
              {item.question}
            </span>
            <span className="text-lb-dark shrink-0">
              {openIndex === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </span>
          </button>
          
          <div 
            className={`overflow-hidden transition-[max-height,opacity] duration-500 ease-in-out ${
              openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="px-6 pb-6 text-lb-text/80 font-sans leading-relaxed text-sm md:text-base border-t border-lb-divider/50 pt-4">
              {item.answer}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Accordion;