// 'use client';

// import React, { } from "react";

// interface CardsSkillsProps {
//   bgSrc: string
//   title: string;
//   number: number;
// }

// const CardsSkills: React.FC<CardsSkillsProps> = ({
//   bgSrc,
//   title,
//   number,
// }) => {

//   const parallaxStyle = {
//     backgroundAttachment: "fixed",      
//     backgroundSize: "50% 80%",
//     backgroundPosition: "bottom",
//     transition: "backgroundSize 0.5s ease-in-out",

//   };

//   return (
//     <figure
//       className="flex items-end h-[350px] w-[280px] md:w-[400px] md:h-[450px] xl:w-[450px] xl:h-[550px]  overflow-hidden"
//       style={{
//         backgroundImage: `url(${bgSrc})`,
//         ...parallaxStyle,
//       }}
//     >
      
//       <figcaption className=" p-5 flex justify-between w-full text-white font-bold">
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
  scrollPosition: number; // Nouvelle prop pour la position de défilement horizontal
}

const CardsSkills: React.FC<CardsSkillsProps> = ({
  bgSrc,
  title,
  number,
  scrollPosition,
}) => {
  const parallaxOffset = scrollPosition * 0.2; // Ajuste la vitesse de défilement (facteur de réduction)

  return (
    <figure
      className="flex items-end h-[350px] w-[280px] md:w-[400px] md:h-[450px] xl:w-[450px] xl:h-[550px] overflow-hidden"
      style={{
        backgroundImage: `url(${bgSrc})`,
        backgroundPosition: `${parallaxOffset}px center`, // Déplace l'image horizontalement
        backgroundSize: "200% 200%",
        transition: "background-position 0.5s ease-out",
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