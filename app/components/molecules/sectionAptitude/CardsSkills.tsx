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
  const [isVisible, setIsVisible] = useState(false);
  const [isXL, setIsXL] = useState(false);
  const [isMd, setIsMd] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const calculateParallaxOffset = () => {
    if (cardRef.current) {
      const cardLeft = cardRef.current.offsetLeft; // Position de la carte dans le conteneur
      return (scrollPosition - cardLeft) * 0.03; // Calcule une position relative pour l'image
    }
    return 0;
  };

  const calculateSpanOffset = () => {
    const baseOffset = isXL ? 400 : isMd ? 350 : 220;
    if (cardRef.current) {
      const cardLeft = cardRef.current.offsetLeft;
      return baseOffset - (scrollPosition - cardLeft) * 0.3;
    }
    return baseOffset;
  };

  const parallaxOffset = isVisible ? calculateParallaxOffset() : 0;
  const spanOffset = isVisible ? calculateSpanOffset() : isXL ? 400 : isMd ? 350 : 220;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    // Gestion du resize pour XL
    const handleResize = () => {
      setIsXL(window.innerWidth >= 1280); // 1280px = xl en Tailwind
      setIsMd(window.innerWidth >= 768 && window.innerWidth < 1280); // 768px = md en Tailwind
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <figure
      ref={cardRef}
      className="relative flex items-end h-[350px] w-[280px] md:w-[400px] md:h-[450px] xl:w-[450px] xl:h-[500px] 2xl:w-[600px] 2xl:h-[700px] bg-[length:110%_100%] 2xl:bg-[length:120%_100%]"
      style={{
        backgroundImage: `url(${bgSrc})`,
        backgroundPosition: `${parallaxOffset}px center`, // L'image suit le défilement horizontal
        transition: "background-position 0.2s linear", // Transition fluide pour l'image
      }}
    >
      {/* Span dynamique */}
      <span
        className="absolute font-montserrat text-3xl font-bold text-white border-2 mb-2 w-14 h-14 flex items-center justify-center "
        style={{
          transform: `translateX(${spanOffset}px)`, // Le span suit le défilement horizontal dans la direction opposée
          transition: "transform 0.1s linear", // Transition fluide pour le span
        }}
      >
        {number}
      </span>

      <figcaption className="p-5 flex justify-between w-full text-white font-bold">
        <h1 className="text-2xl font-montserrat">{title}</h1>
      </figcaption>
    </figure>
  );
};

export default CardsSkills;
