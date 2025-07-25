"use client";

import React, { useEffect, useRef } from "react";
import { motion, useAnimation } from "framer-motion";

interface ScrollingTextProps {
  text: string;
  repeatCount?: number;
  className?: string;
  classNameText?: string;
  direction?: "left" | "right";
  speed?: number;
}

const ScrollingText: React.FC<ScrollingTextProps> = ({
  text,
  repeatCount = 40,
  className,
  classNameText,
  direction = "left",
  speed = 450, // Vitesse par défaut
}) => {
  const controls = useAnimation();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const animation = direction === "left" ? ["0%", "-100%"] : ["-100%", "0%"];
    controls.start({
      x: animation,
      transition: {
        repeat: Infinity,
        duration: speed, // Utilisation de la prop `speed` pour ajuster la durée
        ease: "linear",
      },
    });
  }, [controls, direction, speed]);

  return (
    <section
      ref={containerRef}
      className={`relative overflow-hidden w-full h-[100px] sm:h-[160px] lg:h-[195px] max-w-full text-white flex items-center ${className}`}
    >
      <motion.section
        className={`absolute whitespace-nowrap text-[90px] sm:text-[150px] lg:text-[180px] uppercase flex  ${classNameText}`}
        animate={controls}
      >
        {Array.from({ length: repeatCount }).map((_, index) => (
          <span
            key={index}
            className="font-bigNoodle mr-4 lg:mr-10 h-full text-transparent stroke-white"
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
