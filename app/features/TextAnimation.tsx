"use client";

import React from "react";
import { motion } from "framer-motion";

interface TextAnimationProps {
  text: string; // Le texte à afficher
  className?: string; // Classes CSS optionnelles
}

const TextAnimation: React.FC<TextAnimationProps> = ({ text, className }) => {
  // Divise le texte en mots
  const words = text.split(" ");

  return (
    <h1
      className={`flex flex-wrap justify-center font-bigNoodle break-words whitespace-normal max-w-[px] leading-[1] ${className}`}
    >
      {words.map((word, wordIndex) => (
        <span
          key={wordIndex}
          className="mr-2 inline-block overflow-hidden"
          style={{ height: "" }}
        >
          {" "}
          {/* Chaque mot */}
          {word.split("").map((letter, letterIndex) => (
            <motion.span
              key={letterIndex}
              className="inline-block"
              initial={{ opacity: 0, y: "130%" }} // Commence en bas
              animate={{ opacity: 1, y: "0%" }} // Monte à sa position normale
              transition={{
                duration: 0.3, // Durée de l'animation
                delay: 1 + wordIndex * 0.05 + letterIndex * 0.01, // Ajout d'un délai global de 2 secondes
                ease: "easeOut", // Type d'animation
              }}
            >
              {letter}
            </motion.span>
          ))}
        </span>
      ))}
    </h1>
  );
};

export default TextAnimation;
