"use client";

import React, { useEffect, useRef } from "react";
import { motion, useAnimation } from "framer-motion";

interface ScrollingTextProps {
  text: string;
  repeatCount?: number;
  className?: string;
  classNameText?: string;
  direction?: "left" | "right";
}

const ScrollingText: React.FC<ScrollingTextProps> = ({
  text,
  repeatCount = 40,
  className,
  classNameText,
  direction = "left",
}) => {
  const controls = useAnimation();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const animation = direction === "left" ? ["0%", "-100%"] : ["-100%", "0%"];
    controls.start({
      x: animation,
      transition: {
        repeat: Infinity,
        duration: 590,
        ease: "linear",
      },
    });
  }, [controls, direction]);

  return (
    <section
      ref={containerRef}
      className={`relative overflow-hidden w-full h-[90px] sm:h-[150px] lg:h-[180px] max-w-full text-white flex items-center ${className}`}
    >
      <motion.section
        className={`absolute whitespace-nowrap text-[90px] sm:text-[150px] lg:text-[180px] uppercase flex  ${classNameText}`}
        animate={controls}
      >
        {Array.from({ length: repeatCount }).map((_, index) => (
          <span
            key={index}
            className="font-bigNoodle mr-10 h-full text-transparent stroke-white"
            style={{
              WebkitTextStroke: "2px white",
            }}
          >
            {text}
          </span>
        ))}
      </motion.section>
    </section>
  );
};

export default ScrollingText;


  // // Transformer la position de défilement horizontal en mouvement pour le texte
  // const xTransform = useTransform(
  //   scrollPosition,
  //   [0, scrollWidth],
  //   ["0%", "100%"] // Défile de la position initiale à droite
  // );

  // <section
  //         className="text-white uppercase pl-5 lg:pl-14 h-full"
  //         ref={sectionRef}
  //       >
  //         {/*SECTION avec titre et sous-titre */}
  //         <section className="pt-20">
  //           <h1 className="text-6xl lg:text-[100px] font-bold leading-none tracking-wider">
  //             {datas.aptitudes.skillz.title}
  //           </h1>
  //           <h2 className="text-2xl lg:text-[40px] font-extralight max-w-[550px] leading-none tracking-wider pt-8">
  //             {datas.aptitudes.skillz.subtitle}
  //           </h2>
  //         </section>
  //         {/*SECTION texte défilant en arrière-plan */}
  //         <motion.h3
  //           className="absolute top-44 left-44  w-full -z-10 tracking-wide uppercase  opacity-60 whitespace-nowrap text-[300px] md:text-[400px] md:top-20 md:left-56 lg:left-[440px] xl:text-[500px] xl:top-0"
  //           style={{
  //             x: xTransform, // Utilisation de la position de défilement horizontal
  //           }}
  //         >

  //           <span
  //             className="font-bigNoodle text-transparent stroke-white"
  //             style={{
  //               WebkitTextStroke: "7px #581c87",}}
  //           >
  //             {datas.aptitudes.skillz.grosText}
  //           </span>
  //         </motion.h3>
  //       </section>


  
  // const [scrollWidth, setScrollWidth] = useState(1); // Largeur totale du conteneur scrollable