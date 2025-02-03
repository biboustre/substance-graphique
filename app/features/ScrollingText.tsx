"use client";

import React, { useEffect, useRef } from "react";
import { motion, useAnimation } from "framer-motion";

interface ScrollingTextProps {
  text: string;
  repeatCount?: number;
  className?: string;
}

const ScrollingText: React.FC<ScrollingTextProps> = ({
  text,
  repeatCount = 40,
  className,
}) => {
  const controls = useAnimation();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    controls.start({
      x: ["0%", "-100%"],
      transition: {
        repeat: Infinity,
        duration: 590,
        ease: "linear",
      },
    });
  }, [controls]);

  return (
    <section
      ref={containerRef}
      className={`relative overflow-hidden w-full h-[250px] max-w-full text-white flex items-center ${className}`}
    >
      <motion.div
        className="absolute whitespace-nowrap text-[250px] uppercase flex"
        animate={controls}
      >
        {Array.from({ length: repeatCount }).map((_, index) => (
          <span
            key={index}
            className="font-bigNoodle mr-10 text-transparent stroke-white"
            style={{
              WebkitTextStroke: "2px white",
            }}
          >
            {text}.
          </span>
        ))}
      </motion.div>
    </section>
  );
};

export default ScrollingText;
