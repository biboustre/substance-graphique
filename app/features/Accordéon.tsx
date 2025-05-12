"use client";

import React, { useState, useRef, useEffect } from "react";

interface AccordionProps {
  title: string;
  content: string;
  className?: string;
  text?: string;
  classNameTitle?: string;
}

const Accordéon: React.FC<AccordionProps> = ({
  title,
  content,
  className,
  text,
  classNameTitle,
}) => {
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
    <section className={`relative pl-2 md:pl-0 ${className}`}>
      <section className="flex justify-between items-center pl-2 sm:pl-0">
        <h2
          className={`text-2xl md:text-[27px] 2xl:text-[30px] font-bold w-[80%] ${classNameTitle}`}
        >
          {title}
        </h2>
        <button
          className=" px-4 sm:px-0 pt-4  text-xl font-bold text-white"
          onClick={toggleAccordion}
        >
          <span className="text-6xl font-normal">{isOpen ? "-" : "+"}</span>
        </button>
      </section>

      {text && (
        <p className="pb-8 pl-2  sm:pl-0 text-zinc-300 sm:px-0 md:text-[18px]  w-[80%] 2xl:text-[20px]">
          {text}
        </p>
      )}
      <div
        ref={contentRef}
        className="overflow-hidden transition-[max-height] duration-500 ease-in-out max-h-0"
      >
        <aside className="px-2 text-zinc-300 text-center w-[250px] sm:text-start sm:w-[80%] md:text-[18px] 2xl:text-[22px] ">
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
          height: 1px;
          background-color: #723e56;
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
