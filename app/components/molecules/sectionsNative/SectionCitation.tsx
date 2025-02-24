"use client";

import React, { useRef } from "react";
import { /*motion*/ useAnimation } from "framer-motion";
import useScrollAnimation from "@/app/hooks/use-Scroll-Animation";
// import Image from "next/image";
import TitleMain from "@/app/components/atoms/TitleMain";
import SlideUpReveal from "@/app/features/SlideUpReveal";

interface SectionCitationProps {
  title?: string;
  text: string | string[];
  src?: string;
  children?: React.ReactNode;
  className?: string;
  classNameHr?: string;
  classNameMain?: string;
}

function SectionCitation({
  text,
  src = "",
  children,
  title,
  className,
  classNameHr,
  classNameMain,
}: SectionCitationProps) {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useScrollAnimation(sectionRef, controls);

  return (
    // <section
    //   ref={sectionRef}
    //   className={`relative h-auto px-2  ${classNameMain}`}
    // >
    //   <motion.section
    //     className="absolute inset-0 w-full h-full"
    //     style={{ willChange: "transform" }}
    //   >
    //     {src && (
    //       <Image
    //         src={src}
    //         alt="Background Image"
    //         fill
    //         style={{ objectFit: "cover" }}
    //         quality={80}
    //         loading="lazy"
    //         className="z-10"
    //       />
    //     )}
    //   </motion.section>
    //   <motion.section
    //     initial={{ y: 100 }}
    //     animate={controls}
    //     style={{ willChange: "transform" }}
    //     transition={{ type: "spring", stiffness: 50, damping: 20 }}
    //     className="h-auto py-28  px-2 flex flex-col items-center justify-center gap-8 text-center tracking-wider lg:gap-10"
    //   >
    //     <hr
    //       className={`w-[80%] md:w-[50vw] border-pink-500/50 border-[1.4px] ${classNameHr}`}
    //     />
    //     {title && (
    //       <TitleMain
    //         title={title}
    //         className="text-white text-3xl font-bold md:text-[50px] xl:text-[70px]"
    //       />
    //     )}
    //     {Array.isArray(text) ? (
    //       text.map((line, index) => (
    //         <p
    //           key={index}
    //           className={`text-white text-xl font-semibold   ${className}`}
    //         >
    //           {line}
    //         </p>
    //       ))
    //     ) : (
    //       <p className={`text-white text-xl font-semibold   ${className}`}>
    //         {text}
    //       </p>
    //     )}
    //     <hr
    //       className={`w-[80%] md:w-[50vw] border-pink-500/50 border-[1.4px] ${classNameHr}`}
    //     />
    //     {children}
    //   </motion.section>
    // </section>
    <>
      <SlideUpReveal className={classNameMain} src={src}>
        <section className="h-auto py-28  px-2 flex flex-col items-center justify-center gap-8 text-center tracking-wider lg:gap-10">
          <hr
            className={`w-[80%] md:w-[50vw] border-pink-500/50 border-[1.4px] ${classNameHr}`}
          />
          {title && (
            <TitleMain
              title={title}
              className="text-white text-3xl font-bold md:text-[50px] xl:text-[70px]"
            />
          )}
          {Array.isArray(text) ? (
            text.map((line, index) => (
              <p
                key={index}
                className={`text-white text-xl font-semibold   ${className}`}
              >
                {line}
              </p>
            ))
          ) : (
            <p className={`text-white text-xl font-semibold   ${className}`}>
              {text}
            </p>
          )}
          <hr
            className={`w-[80%] md:w-[50vw] border-pink-500/50 border-[1.4px] ${classNameHr}`}
          />
          {children}
        </section>
      </SlideUpReveal>
    </>
  );
}

export default SectionCitation;

// a laglo st raphael vers le palais des sports handball petite porte a gauche parking ya une passerelle et batiment sur ma gauche
