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

  // useEffect(() => {
  //   controls.start({
  //     x: ["0%", "-100%"],
  //     transition: {
  //       repeat: Infinity,
  //       duration: 590,
  //       ease: "linear",
  //     },
  //   });
  // }, [controls]);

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
      className={`relative overflow-hidden w-full h-[90px] sm:h-[150px] lg:h-[200px] max-w-full text-white flex items-center ${className}`}
    >
      <motion.section
        className={`absolute whitespace-nowrap text-[90px] sm:text-[150px] lg:text-[200px] uppercase flex ${classNameText}`}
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
