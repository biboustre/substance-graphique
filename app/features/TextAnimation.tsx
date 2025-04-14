"use client";

import { usePathname } from "next/navigation";
import React from "react";
import { motion } from "framer-motion";

interface TextAnimationProps {
  text: string; // Le texte à afficher
  className?: string; // Classes CSS optionnelles
}

const TextAnimation: React.FC<TextAnimationProps> = ({ text, className }) => {
  // Divise le texte en lettres individuelles
  const letters = text.split("");

  const pathname = usePathname();
  const isNative = pathname === "/";

  return (
    <h1
      className={`${
        isNative
          ? "text-5xl md:text-7xl lg:text-7xl 2xl:text-8xl uppercase font-bigNoodle tracking-wide max-w-[800px]"
          : "text-6xl sm:text-9xl uppercase font-bigNoodle tracking-wide max-w-[900px] 2xl:text-[150px]"
      }flex overflow-hidden text-white ${className}`}
    >
      {letters.map((letter, index) => (
        <motion.span
          key={index}
          className="inline-block"
          initial={{ y: "100%" }} // Commence en bas
          animate={{ y: "0%" }} // Monte à sa position normale
          transition={{
            duration: 0.5, // Durée de l'animation
            delay: index * 0.03, // Décalage pour créer l'effet de vague
            ease: "easeOut",
          }}
        >
          {letter === " " ? "\u00A0" : letter} {/* Gère les espaces */}
        </motion.span>
      ))}
    </h1>
  );
};

export default TextAnimation;
