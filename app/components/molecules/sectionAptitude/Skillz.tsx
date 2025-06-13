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
  // Ref pour la section des spans
  // Ref pour la section contenant les textes de fin
  const endTextSectionRef = useRef<HTMLDivElement>(null);
  // const [triggered, setTriggered] = useState(false);

  // 1. MotionValue pour le scroll horizontal
  const scrollX = useMotionValue(0);

  // 2. Met à jour scrollX à chaque scroll horizontal du container
  useEffect(() => {
    const handleScroll = () => {
      if (scrollContainerRef.current) {
        scrollX.set(scrollContainerRef.current.scrollLeft);
      }
    };
    const node = scrollContainerRef.current;
    if (node) node.addEventListener("scroll", handleScroll);
    return () => {
      if (node) node.removeEventListener("scroll", handleScroll);
    };
  }, [scrollX]);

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

  // Intersection Observer pour déclencher l'animation quand la section entre à 30% dans la vue

  // // Transformer la position de défilement horizontal en mouvement pour le texte
  const xTransform = useTransform(
    scrollPositionTextDefilant,
    [0, scrollWidth],
    ["0%", "100%"] // Défile de la position initiale à droite
  );

  const texts = ["tout ce dont", "vous avez besoin", "pour votre image"];
  // 1. MotionValue pour le scroll horizontal global
  const globalScrollX = useMotionValue(0);

  useEffect(() => {
    const handleScroll = () => {
      globalScrollX.set(window.scrollX);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [globalScrollX]);

  // 2. Paramètres pour l'effet
  const slideDistance = 0; // Ajuste selon ton design
  const delays = [0, 0.4, 0.9]; // Délai en proportion du scroll (0%, 40%, 90%)

  // 3. Crée les transforms pour chaque texte (pas dans un map !)
  const xTransform0 = useTransform(
    globalScrollX,
    [0, slideDistance],
    [slideDistance, 220]
  );
  const xTransform1 = useTransform(
    globalScrollX,
    [slideDistance * delays[1], slideDistance],
    [slideDistance, 220]
  );
  const xTransform2 = useTransform(
    globalScrollX,
    [slideDistance * delays[2], slideDistance],
    [slideDistance, 220]
  );
  const xTransforms = [xTransform0, xTransform1, xTransform2];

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
                WebkitTextStroke: "2px #581c87",
              }}
            >
              {datas.aptitudes.skillz.grosText}
            </span>
          </motion.h3>
        </section>

        {/* section contenant les cartes */}
        <section className="flex pb-32 gap-20 md:gap-28 lg:gap-52 mr-56">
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
        {/* <section
          className="flex flex-col text-white uppercase font-bold md:text-[160px] min-w-[600px] flex-shrink-0 items-center justify-center leading-none md:w-[150vw] mr-"
          style={{
            lineHeight: 0.8,
            letterSpacing: 0,
          }}
        >
          {texts.map((text, index) => (
            <motion.h3 key={index}>{text}</motion.h3>
          ))}
        </section> */}
        <section
          ref={endTextSectionRef}
          className="relative min-w-[150vw] h-[600px] flex flex-col justify-center items-end mr-64"
        >
          {texts.map((text, i) => (
            <motion.h3
              key={i}
              style={{
                x: xTransforms[i],
              }}
              className="text-white uppercase font-bold md:text-[150px] leading-none pointer-events-none select-none"
            >
              {text}
            </motion.h3>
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
