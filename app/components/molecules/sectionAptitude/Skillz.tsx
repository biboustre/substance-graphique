"use client";

import React, { useEffect, useRef, useState } from "react";
import datas from "../../../data/datas";
import Image from "next/image";
import CardsSkills from "./CardsSkills";
import { motion, useTransform, useMotionValue } from "framer-motion";
import Footer from "@/app/layout/footer/Footer";
import { LiberezPotentielProjet } from "../sectionQrCode";

const Skillz = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [scrollPosition, setScrollPosition] = useState(0); // État pour suivre la position de défilement horizontal
  const [scrollWidth, setScrollWidth] = useState(1); // Largeur totale du conteneur scrollable
  const scrollPositionTextDefilant = useMotionValue(0); // État pour suivre la position de défilement horizontal
  const [translateX, setTranslateX] = useState(0); // État pour contrôler la position verticale de l'image d'arrière-plan

  useEffect(() => {
    const handleWheel = (event: WheelEvent) => {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollLeft += event.deltaY;
      }
    };

    const handleScroll = () => {
      if (scrollContainerRef.current) {
        const scrollLeft = scrollContainerRef.current.scrollLeft;
        setScrollPosition(scrollLeft); // Met à jour la position de défilement horizontal
        scrollPositionTextDefilant.set(scrollLeft);
      }
    };

    const scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      scrollContainer.addEventListener("wheel", handleWheel);
      scrollContainer.addEventListener("scroll", handleScroll);
    }

    return () => {
      if (scrollContainer) {
        scrollContainer.removeEventListener("wheel", handleWheel);
        scrollContainer.removeEventListener("scroll", handleScroll);
      }
    };
  }, [scrollPositionTextDefilant]); // Ajout de scrollPositionTextDefilant comme dépendance

  useEffect(() => {
    const updateScrollWidth = () => {
      if (scrollContainerRef.current) {
        setScrollWidth(
          scrollContainerRef.current.scrollWidth -
            scrollContainerRef.current.clientWidth
        );
      }
    };

    const scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      updateScrollWidth(); // Met à jour la largeur scrollable
    }

    window.addEventListener("resize", updateScrollWidth);

    return () => {
      window.removeEventListener("resize", updateScrollWidth);
    };
  }, []);

  // // Transformer la position de défilement horizontal en mouvement pour le texte
  const xTransform = useTransform(
    scrollPositionTextDefilant,
    [0, scrollWidth],
    ["0%", "100%"] // Défile de la position initiale à droite
  );

  return (
    <section className="relative h-screen">
      {/* image de fond */}
      <Image
        src={datas.aptitudes.skillz.bgSrc}
        alt={datas.aptitudes.skillz.alt}
        fill
        className="object-cover -z-10"
        loading="lazy"
        quality={80}
      />

      {/* section avec titre et texte */}
      <section
        ref={scrollContainerRef}
        className="h-screen pt-40  flex overflow-y-hidden items-center hide-scrollbar w-auto "
        style={{ transition: "0.5s ease-out" }}
      >
        <section
          className="text-white uppercase pl-5 lg:pl-14 h-full mr-40"
          ref={sectionRef}
        >
          {/*SECTION avec titre et sous-titre */}
          <section className="pt-20">
            <h1 className="text-6xl lg:text-[100px] font-bold leading-none tracking-wider">
              {datas.aptitudes.skillz.title}
            </h1>
            <h2 className="text-2xl lg:text-[40px] font-extralight max-w-[550px] leading-none tracking-wider pt-8">
              {datas.aptitudes.skillz.subtitle}
            </h2>
          </section>
          {/*SECTION texte défilant en arrière-plan */}
          <motion.h3
            className="absolute top-44 left-44  w-full -z-10 tracking-wide uppercase  opacity-60 whitespace-nowrap text-[300px] md:text-[400px] md:top-20 md:left-56 lg:left-[440px] xl:text-[500px] xl:top-0 2xl:top-52 2xl:text-[600px]"
            style={{
              x: xTransform, // Utilisation de la position de défilement horizontal
            }}
          >
            <span
              className="font-bigNoodle text-transparent stroke-white"
              style={{
                WebkitTextStroke: "7px #581c87",
              }}
            >
              {datas.aptitudes.skillz.grosText}
            </span>
          </motion.h3>
        </section>

        {/* section contenant les cartes */}
        <section className="flex pb-32 gap-20 md:gap-28 lg:gap-52 mr-40">
          {datas.aptitudes.cardsSkills.map((card, index) => (
            <CardsSkills
              key={index}
              bgSrc={card.src}
              title={card.title}
              number={card.number}
              scrollPosition={scrollPosition} // Passe la position de défilement horizontal à chaque carte
            />
          ))}
        </section>

        {/* texte de fin animé avant le footer */}
        <section
          ref={sectionRef}
          className="flex flex-col"
          style={{
            transform: `translateX(${translateX}%)`, // Applique une translation verticale en fonction du défilement
            willChange: "transform", // Optimisation des performances pour les transformations
          }}
        >
          {datas.aptitudes.textEndSkills.map((text, index) => (
            <motion.p
              key={index}
              initial={{ x: 100, opacity: 0 }} // Commence hors de la vue à droite
              whileInView={{ x: 0, opacity: 1 }} // Anime vers sa position finale
              viewport={{ once: true, margin: "-150px" }} // Détecte lorsqu'il est dans la vue
              transition={{
                delay: index * 0.6, // Ajoute un délai pour chaque phrase
                type: "spring",
                stiffness: 50,
                damping: 20,
              }}
              className="text-slate-300 text-4xl md:text-[120px] 2xl:text-[150px] leading-none uppercase text-center font-extrabold font-bigNoodle tracking-widest w-[100vw]"
            >
              {text}
            </motion.p>
          ))}
        </section>
        <LiberezPotentielProjet
          bgSrc={datas.qrCode.liberezPotentielProjet.bgSrc}
          classContent="w-[100vw] mr-64"
        
        />
        <Footer className="-rotate-90 fixed mr-32" classNameTexts="w-[400px]" />
      </section>
    </section>
  );
};

export default Skillz;
