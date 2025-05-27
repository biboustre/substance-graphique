"use client";

import React, { useState, useRef, useEffect } from "react";

interface AccordionProps {
  title: string;
  content: string;
  className?: string;
  text?: string;
  classNameTitle?: string;
  subtitle?: string;
  classContainerTitle?: string;
  classSubtitle?: string;
}

const Accordéon: React.FC<AccordionProps> = ({
  title,
  content,
  className,
  // text,
  classNameTitle,
  subtitle,
  classContainerTitle,
  classSubtitle,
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
    <section className={`relative h-auto pl- md:pl-0 ${className}`}>
      <section className="flex justify-between h-auto items-center  font-montserrat">
        <section
          className={`flex flex-col  py-6 max-w-[900px] ${classContainerTitle}`}
        >
          <h2
            className={`text-base sm:text-start  font-bold ${classNameTitle}`}
          >
            {title}
          </h2>

          {subtitle && (
            <p
              style={{ lineHeight: 1.1 }}
              className={`text-zinc-300 md:text-[18px] 2xl:text-[20px]  ${classSubtitle}`}
            >
              {subtitle}
            </p>
          )}
        </section>

        <button
          className=" px-4 sm:px-0 pt-  text-xl font- text-white"
          onClick={toggleAccordion}
        >
          <span className="text-6xl md:text-[90px]">{isOpen ? "-" : "+"}</span>
        </button>
      </section>

      {/* {text && (
        <p className="pb-8 pl-2  sm:pl-0 text-zinc-300 sm:px-0 md:text-[18px]  w-[80%] 2xl:text-[20px]">
          {text}
        </p>
      )} */}
      <div
        ref={contentRef}
        className="overflow-hidden duration-500 ease-in-out max-w-[1100px]"
      >
        <aside className="  text-zinc-300 font-montserrat w-[250px] sm:text-start sm:w-[80%] md:text-[18px] 2xl:text-[22px] ">
          <p className="pb-6" 
          style={{ lineHeight: 1.1 }}
          >
            {content}
          </p>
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
