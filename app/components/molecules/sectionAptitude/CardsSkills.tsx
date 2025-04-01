'use client';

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
  const cardRef = useRef<HTMLDivElement>(null);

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
      className="flex items-end h-[350px] w-[280px] md:w-[400px] md:h-[450px] xl:w-[600px] xl:h-[700px] overflow-hidden"
      style={{
        backgroundImage: `url(${bgSrc})`,
        backgroundPosition: `${parallaxOffset}px center`,
        backgroundSize: "110% 100%",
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

