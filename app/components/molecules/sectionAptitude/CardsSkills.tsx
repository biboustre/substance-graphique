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
