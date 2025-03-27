// 'use client';

// import React from "react";

// interface CardsSkillsProps {
//   bgSrc: string;
//   title: string;
//   number: number;
//   scrollPosition: number; // Nouvelle prop pour la position de défilement horizontal
// }

// const CardsSkills: React.FC<CardsSkillsProps> = ({
//   bgSrc,
//   title,
//   number,
//   scrollPosition,
// }) => {
//   const parallaxOffset = scrollPosition * 0.1; // Ajuste la vitesse de défilement (facteur de réduction)

//   return (
//     <figure
//       className="flex items-end h-[350px] w-[280px] md:w-[400px] md:h-[450px] xl:w-[450px] xl:h-[550px] overflow-hidden"
//       style={{
//         backgroundImage: `url(${bgSrc})`,
//         backgroundPosition: `${parallaxOffset}px center`,
//         backgroundSize: "150% 100%",
//         transition: "background-position 0.5s ease-out",
//       }}
//     >
//       <figcaption className="p-5 flex justify-between w-full text-white font-bold">
//         <h1 className="text-2xl">{title}</h1>
//         <span className="border-2 text-3xl w-14 text-center py-2">
//           {number}
//         </span>
//       </figcaption>
//     </figure>
//   );
// };

// export default CardsSkills;

// "use client";

// import React, { useEffect, useState, useRef } from "react";

// interface CardsSkillsProps {
//   bgSrc: string;
//   title: string;
//   number: number;
//   scrollPosition: number; // Position de défilement horizontal
// }

// const CardsSkills: React.FC<CardsSkillsProps> = ({
//   bgSrc,
//   title,
//   number,
//   scrollPosition,
// }) => {
//   const [isVisible, setIsVisible] = useState(false); 
//   const [initialScrollPosition, setInitialScrollPosition] = useState(0); // Position de défilement au moment où la carte devient visible
//   const cardRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setIsVisible(true); 
//           setInitialScrollPosition(scrollPosition); // Enregistre la position de défilement actuelle
//         } else {
//           setIsVisible(false);
//         }
//       },
//       { threshold: 0.3 } // La carte doit être visible à 30%
//     );

//     if (cardRef.current) {
//       observer.observe(cardRef.current);
//     }

//     return () => {
//       if (cardRef.current) {
//         observer.unobserve(cardRef.current);
//       }
//     };
//   }, [scrollPosition]);

//   // Calcul du décalage basé sur le défilement horizontal relatif à la carte
//   const parallaxOffset = isVisible
//     ? (scrollPosition - initialScrollPosition) * 1 // Décalage relatif à la position initiale
//     : 0.8; // Pas de décalage si la carte n'est pas visible

//   return (
//     <figure
//       ref={cardRef}
//       className="flex items-end h-[350px] w-[280px] md:w-[400px] md:h-[450px] xl:w-[600px] xl:h-[650px] overflow-hidden"
//       style={{
//         backgroundImage: `url(${bgSrc})`,
//         backgroundPosition: ` ${parallaxOffset}px center `, // Déplace l'image horizontalement
//         backgroundSize: "120% 100%", // Agrandit l'image pour éviter les bords
//         transition: isVisible ? "background-position 0.5s ease-out" : "none", // Transition fluide
//       }}
//     >
//       <figcaption className="p-5 flex justify-between w-full text-white font-bold">
//         <h1 className="text-2xl">{title}</h1>
//         <span className="border-2 text-3xl w-14 text-center py-2">
//           {number}
//         </span>
//       </figcaption>
//     </figure>
//   );
// };

// export default CardsSkills;

'use client';

import React from "react";

interface CardsSkillsProps {
  bgSrc: string;
  title: string;
  number: number;
  scrollPosition: number; // Position de défilement horizontal
}

const CardsSkills: React.FC<CardsSkillsProps> = ({
  bgSrc,
  title,
  number,
  scrollPosition,
}) => {
  // Calcul du décalage basé sur le défilement horizontal
  const factor = 0.05; // Ajustez ce facteur pour contrôler la vitesse du mouvement
  const parallaxOffset = scrollPosition * factor; // Déplace l'image en fonction du défilement horizontal

  return (
    <figure
      className="flex items-end h-[350px] w-[280px] md:w-[400px] md:h-[450px] xl:w-[600px] xl:h-[700px] overflow-hidden"
      style={{
        backgroundImage: `url(${bgSrc})`,
        backgroundPosition: `${parallaxOffset}px center`,
        backgroundSize: "150% 100%", 
        transition: "0.5s ease-out",
      }}
    >
      <figcaption className="p-5 flex justify-between w-full text-white font-bold">
        <h1 className="text-2xl">{title}</h1>
        <span className="border-2 text-3xl w-14 text-center py-2">
          {number}
        </span>
      </figcaption>
    </figure>
  );
};

export default CardsSkills;