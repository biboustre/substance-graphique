// "use client";

// import React from "react";
// import Image from "next/image";
// import { motion } from "framer-motion";
// import Link from "next/link";
// import TitleMain from "../../atoms/titles/TitleMain";

// interface CardsPortfolioEchantillionProps {
//   src: string;
//   alt?: string;
//   title: string;
//   text?: string;
//   href?: string;
//   number: number;
//   index: number; // Ajout de l'index pour alterner les positions
// }

// function CardsPortfolioEchantillion({
//   src,
//   alt = "",
//   title,
//   // text,
//   href = "",
//   number,
//   index,
// }: CardsPortfolioEchantillionProps) {
//   // Détermine si la carte doit être alignée à gauche ou à droite
//   const isLeft = index % 2 === 0;

//   return (
//     <motion.section
//       className={`relative group inline-block cursor-pointer rounded-xl w-full h-[300px] hover:rounded-none md:h-[35vw] md:w-[60vw] max-w-[700px] max-h-[470px] hover-cards ${
//         isLeft ? "mr-auto" : "ml-auto"
//       }`} // Aligne à gauche ou à droite
//       initial={{ opacity: 0, y: -50 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       whileHover={{ scale: 0.95 }}
//       viewport={{ once: true, amount: 0 }}
//       transition={{
//         opacity: { duration: 2, delay: 0.5 },
//         scale: { duration: 0.4 },
//       }}
//     >
//       <Link
//         href={href}
//         className="size-full inline-block hover-cards relative hover:rounded-none overflow-hidden"
//       >
//         <motion.figure
//           initial={{ scale: 1.2 }} // Zoom initial de l'image
//           whileInView={{ scale: 1 }} // Dézoom progressif
//           viewport={{ once: true, amount: 0.2 }} // Déclenchement lorsque 20% de l'image est visible
//           transition={{ duration: 1.5 }} // Durée de l'animation
//           className="relative size-full hover:rounded-none"
//         >
//           <Image
//             src={src}
//             alt={alt}
//             fill
//             quality={100}
//             loading="lazy"
//             className="rounded-xl object-cover duration-500 group-hover:scale-110 hover:rounded-none "
//           />
//           <div className="absolute inset-0 bg-black/40 pointer-events-none"></div>
//         </motion.figure>
//       </Link>
//       {/* Figcaption avec position alternée */}
//       <figcaption
//         className={`absolute overflow-hidden  inset-0  text-center rounded-xl hover:rounded-none flex pt-[10%] ${
//           isLeft
//             ? "md:right-[-17%] md:justify-end md:text-right" // Position à gauche
//             : "md:left-[-17%] md:justify-start md:text-left" // Position à droite
//         }`}
//       >
//         <motion.section
//           initial={{ opacity: 0, y: 80 }} // Les éléments commencent invisibles et en bas
//           whileInView={{ opacity: 1, y: 0 }} // Ils apparaissent et remontent à leur position initiale
//           viewport={{ once: true, amount: 0.4 }} // Déclenchement lorsque 40% de l'élément est visible
//           transition={{
//             opacity: { duration: 0.8 },
//             y: { duration: 1.2 },
//             delayChildren: 0.2, // Délai pour les enfants
//             staggerChildren: 0.1, // Animation en cascade pour les enfants
//           }}
//           className={`p-5 text-white ${
//             isLeft
//               ? "text-right flex flex-col gap-20 justify-start"
//               : "text-left flex flex-col gap-20 justify-start"
//           }`}
//         >
//           <motion.span
//             className={`inline-block text-3xl  ${isLeft ? "-mr-5" : "-ml-5"}`}
//             initial={{ opacity: 0, y: 50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             {number}
//           </motion.span>
//           <motion.section
//             initial={{ opacity: 0, y: 50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             <TitleMain
//               className="text-2xl  text-white tracking-wider"
//               title={title}
//             />
//           </motion.section>
//           {/* <motion.p
//             className="text-lg text-white"
//             initial={{ opacity: 0, y: 50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             {text}
//           </motion.p> */}
//         </motion.section>
//       </figcaption>
//     </motion.section>
//   );
// }

// export default CardsPortfolioEchantillion;

"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import TitleMain from "../../atoms/titles/TitleMain";

interface CardsPortfolioEchantillionProps {
  src: string;
  alt?: string;
  title: string;
  text?: string;
  href?: string;
  number: number;
  index: number;
}

function CardsPortfolioEchantillion({
  src,
  alt = "",
  title,
  href = "",
  number,
  index,
}: CardsPortfolioEchantillionProps) {
  const isLeft = index % 2 === 0;

  // Ref pour la carte
  const cardRef = useRef<HTMLDivElement>(null);

  // Parallax sur l'image
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  // L'image bouge plus vite que la carte (parallax)
  // Ajuste les valeurs pour l'intensité de l'effet
  const imageY = useTransform(scrollYProgress, [0, 1], ["-90px", "90px"]);

  return (
    <motion.section
      ref={cardRef}
      className={`relative group inline-block cursor-pointer rounded-xl w-full h-[300px] hover:rounded-none md:h-[35vw] md:w-[60vw] max-w-[700px] max-h-[470px] hover-cards 2xl:max-w-[1000px] 2xl:max-h-[700px] ${
        isLeft ? "mr-auto" : "ml-auto"
      }`}
      initial={{ opacity: 0, y: -50 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 0.95 }}
      viewport={{ once: true, amount: 0 }}
      transition={{
        opacity: { duration: 2, delay: 0.5 },
        scale: { duration: 0.4 },
      }}
    >
      <Link
        href={href}
        className="size-full inline-block hover-cards relative hover:rounded-none overflow-hidden"
      >
        <motion.section
          initial={{ scale: 1.2 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.5 }}
          className="relative size-full hover:rounded-none"
        >
          {/* Parallax sur l'image */}
          <motion.figure
            style={{ y: imageY }}
            className="absolute w-[130%] h-[130%] left-[-15%] top-[-15%]"
          >
            <Image
              src={src}
              alt={alt}
              fill
              quality={100}
              loading="lazy"
              className="object-cover duration-500 group-hover:scale-110 hover:rounded-none"
              style={{
                borderRadius: "inherit",
                pointerEvents: "none",
              }}
            />
            <div className="absolute inset-0 bg-black/40 pointer-events-none"></div>
          </motion.figure>
        </motion.section>
      </Link>
      {/* Figcaption avec position alternée */}
      <figcaption
        className={`absolute overflow-hidden inset-0 text-center rounded-xl hover:rounded-none flex pt-[10%] 2xl:pt-[18%] ${
          isLeft
            ? "md:right-[-17%] md:justify-end md:text-right"
            : "md:left-[-17%] md:justify-start md:text-left"
        }`}
      >
        <motion.section
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            opacity: { duration: 0.8 },
            y: { duration: 1.2 },
            delayChildren: 0.2,
            staggerChildren: 0.1,
          }}
          className={`p-5 text-white ${
            isLeft
              ? "text-right flex flex-col gap-20 justify-start"
              : "text-left flex flex-col gap-20 justify-start"
          }`}
        >
          <motion.span
            className={`inline-block text-3xl  ${isLeft ? "-mr-5" : "-ml-5"}`}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {number}
          </motion.span>
          <motion.section
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <TitleMain
              className="text-2xl  text-white tracking-wider 2xl:text-8xl"
              title={title}
            />
          </motion.section>
        </motion.section>
      </figcaption>
    </motion.section>
  );
}

export default CardsPortfolioEchantillion;
