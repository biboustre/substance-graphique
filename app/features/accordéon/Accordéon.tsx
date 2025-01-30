'use client';

import React, { useState } from "react";

interface AccordionProps {
  title: string;
  content: string;
}

const Accordéon: React.FC<AccordionProps> = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <section className="relative ">
      <button
        className="flex justify-between items-center w-full px-4 py-4 sm:px-0 text-left text-xl font-bold text-white"
        onClick={toggleAccordion}
      >
        <span>{title}</span>
        <span>{isOpen ? "-" : "+"}</span>
      </button>
      {isOpen && (
        <div className="p-4 text-white">
          <p>{content}</p>
        </div>
      )}
      <style jsx>{`
        section::before,
        section::after {
          content: '';
          position: absolute;
          left: 0%;
          width: 80%;
          height: 0.3px;
          background-color: #e5e7eb; /* Tailwind's gray-200 */
        }
        section::before {
          top: 0;
        }
        section::after {
          bottom: 0;
        }
      `}</style>
    </section>
  );
};

export default Accordéon;