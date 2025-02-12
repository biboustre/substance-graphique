"use client";

import React, { useState, useRef, useEffect } from "react";

interface AccordionProps {
  title: string;
  content: string;
  className?: string;
  text?: string;
}

const Accordéon: React.FC<AccordionProps> = ({ title, content, className, text }) => {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.style.maxHeight = isOpen
        ? `${contentRef.current.scrollHeight}px`
        : "0px";
    }
  }, [isOpen]);

  return (
    <section className={`relative ${className}`}>
      <button
        className="flex justify-between items-center w-full px-4 py-6 sm:px-0 text-left text-xl font-bold text-white"
        onClick={toggleAccordion}
      >
        <span>{title}</span>
        <span className="text-6xl font-normal">{isOpen ? "-" : "+"}</span>
      </button>
      {text && <p className="p-4 text-white">{text}</p>}
      <div
        ref={contentRef}
        className="overflow-hidden transition-[max-height] duration-500 ease-in-out max-h-0"
      >
        <aside className="p-4 text-white w-[80%]">
          <p>{content}</p>
        </aside>
      </div>
      <style jsx>{`
        section::before,
        section::after {
          content: "";
          position: absolute;
          left: 0%;
          width: 80%;
          height: 0.3px;
          background-color: #e5e7eb;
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
