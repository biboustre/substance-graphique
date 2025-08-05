"use client";

import React, { useState, useRef, useEffect } from "react";
import { montserrat } from "../font";

interface AccordionProps {
  title: string;
  content: string;
  className?: string;
  text?: string;
  classNameTitle?: string;
  subtitle?: string;
  classContainerTitle?: string;
  classSubtitle?: string;
  index?: number;
  lastIndex?: number;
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
  // index,
  // lastIndex,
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
    // <section
    //   className={`relative h-auto pl- md:pl-0 border-t-2 border-[#723e56] ${className} ${
    //     index === lastIndex ? "border-b-2 " : ""
    //   }`}
    // >
    <section className={`relative h-auto pl- md:pl-0 ${className} `}>
      <section
        className={`relative flex justify-between h-auto items-center  ${montserrat.className} max-w-[1100px] mx-auto `}
      >
        {/* Bordure top */}
        <div className="absolute left-0  top-0 w-[80%] h-0.5 bg-[#723e56] max-w-[900px] 2xl:" />
        {/* Bordure bottom seulement pour le dernier */}
        {/* {index === lastIndex && (
        <div className="absolute left-0  bottom-0 w-[80%] h-0.5 bg-[#723e56] max-w-[900px] 2xl:" />
        )} */}

        <section
          className={`flex flex-col gap-2 py-10 max-w-[900px] ${classContainerTitle} `}
        >
          <h2
            className={`sm:text-start  font-bold max-w-[800px] 2xl:text- 2xl:max-w-[800px] ${classNameTitle}`}
          >
            {title}
          </h2>

          {subtitle && (
            <p
              style={{ lineHeight: 1.1 }}
              className={`text-zinc-300 text-sm sm:text-base md:text-[18px] 2xl:text-[20px]  ${classSubtitle}`}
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
        className="overflow-hidden duration-500 ease-in-out max-w-[1100px] mx-auto"
      >
        {/* <aside className="  text-zinc-300 font-montserrat w- pr-8 sm:pr-0 sm:text-start sm:w-[80%] text-sm sm:text-base md:text-[18px] 2xl:text-[20px] ">
          <p className="pb-6" style={{ lineHeight: 1.1 }}>
            {content}
          </p>
        </aside> */}
        <aside className="text-zinc-300 font-montserrat w- pr-8 sm:pr-0 sm:text-start sm:w-[80%] text-sm sm:text-base md:text-[18px] 2xl:text-[20px]">
          {content.split("\n\n").map((paragraph, i) => (
            <p key={i} className="pb-6" style={{ lineHeight: 1.1 }}>
              {paragraph.split("\n").map((line, j) => (
                <React.Fragment key={j}>
                  {line}
                  <br />
                </React.Fragment>
              ))}
            </p>
          ))}
        </aside>
      </div>
      {/* <style jsx>{`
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
      `}</style> */}
    </section>
  );
};

export default Accordéon;
