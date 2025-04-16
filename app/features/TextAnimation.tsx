// "use client";

// import React from "react";
// import { motion } from "framer-motion";

// interface TextAnimationProps {
//   text: string; // Le texte à afficher
//   className?: string; // Classes CSS optionnelles
// }

// const TextAnimation: React.FC<TextAnimationProps> = ({ text, className }) => {
//   // Divise le texte en lettres individuelles
//   const letters = text.split("");

//   return (
//     <h1
//       className={`flex justify-center font-bigNoodle break-words whitespace-normal max-w-[600px] ${className }`}
//     >
//       {letters.map((letter, index) => (
//         <motion.span
//           key={index}
//           className=""
//           initial={{ opacity: 0, y: "100%" }} // Commence en bas
//           animate={{ opacity: 1, y: "0%" }} // Monte à sa position normale
//           transition={{
//             duration: 0.4, // Durée de l'animation
//             delay: index * 0.01, // Décalage pour créer l'effet de vague
//             ease: "easeOut", // Type d'animation
//           }}
//         >
//           {letter === " " ? "\u00A0" : letter} {/* Gère les espaces */}
//         </motion.span>
//       ))}
//     </h1>
//   );
// };

// export default TextAnimation;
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
        <span key={wordIndex} className="mr-2 inline-block"> {/* Chaque mot */}
          {word.split("").map((letter, letterIndex) => (
            <motion.span
              key={letterIndex}
              className="inline-block"
              initial={{ opacity: 0, y: "100%" }} // Commence en bas
              animate={{ opacity: 1, y: "0%" }} // Monte à sa position normale
              transition={{
                duration: 0.4, // Durée de l'animation
                delay: wordIndex * 0.1 + letterIndex * 0.02, // Décalage pour créer l'effet de vague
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