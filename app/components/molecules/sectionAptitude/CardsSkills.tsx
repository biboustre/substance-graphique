"use client";

import React, { useEffect, useRef, useState } from "react";

interface CardsSkillsProps {
  bgSrc: string;
  title: string;
  number: number;
  scrollPosition: number; // Position de défilement locale passée depuis le parent
}

const CardsSkills: React.FC<CardsSkillsProps> = ({
  bgSrc,
  title,
  number,
  scrollPosition,
}) => {
  const [isVisible, setIsVisible] = useState(false); // État pour suivre la visibilité
  // const [backgroundSize, setBackgroundSize] = useState("110% 100%"); // État pour gérer la taille du background
  const cardRef = useRef<HTMLDivElement>(null);

  // useEffect(() => {
  //   const handleResize = () => {
  //     if (window.innerWidth >= 1536) {
  //       // Taille d'écran 2xl ou plus
  //       setBackgroundSize("120% 100%");
  //     } else {
  //       // Taille d'écran inférieure à 2xl
  //       setBackgroundSize("110% 100%");
  //     }
  //   };

  //   // Initialisation et écoute des changements de taille d'écran
  //   handleResize();
  //   window.addEventListener("resize", handleResize);

  //   return () => {
  //     window.removeEventListener("resize", handleResize);
  //   };
  // }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting); // Met à jour la visibilité
      },
      { threshold: 0 } // Déclenche lorsque 50% de la carte est visible
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  const calculateParallaxOffset = () => {
    if (cardRef.current) {
      const cardLeft = cardRef.current.offsetLeft; // Position de la carte dans le conteneur
      return (scrollPosition - cardLeft) * 0.05; // Calcule une position relative
    }
    return 0;
  };

  const parallaxOffset = isVisible ? calculateParallaxOffset() : 0; // Applique l'effet uniquement si visible

  return (
    <figure
      ref={cardRef}
      className="flex items-end h-[350px] w-[280px] md:w-[400px] md:h-[450px] xl:w-[450px] xl:h-[500px] 2xl:w-[600px] 2xl:h-[700px] overflow-hidden bg-[length:110%_100%] 2xl:bg-[length:120%_100%]"
      style={{
        backgroundImage: `url(${bgSrc})`,
        backgroundPosition: `${parallaxOffset}px center`,
        // backgroundSize: "110% 100%",
        // backgroundSize: backgroundSize, // Utilise la taille dynamique du background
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
