"use client";

import React, { useEffect, useRef, useState } from "react";
import datas from "../../../data/datas";
import Image from "next/image";
import CardsSkills from "./CardsSkills";
import { motion, useAnimation } from "framer-motion";
import Footer from "@/app/layout/footer/Footer";

const Skillz = () => {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [scrollPosition, setScrollPosition] = useState(0); // État pour suivre la position de défilement horizontal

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
  }, []);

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
        className="h-screen pt-40  flex overflow-y-hidden items-center hide-scrollbar w-auto gap-40 "
        style={{ transition: "0.5s ease-out" }}
      >
        <section className="text-white uppercase pl-5 lg:pl-32">
          <h1 className="text-5xl md:text- lg:text-[130px] font-bold leading-none tracking-wider">
            {datas.aptitudes.skillz.title}
          </h1>
          <h2 className="text-2xl md:text- lg:text-[50px] font-extralight max-w-[550px] leading-none tracking-wider pt-8">
            {datas.aptitudes.skillz.subtitle}
          </h2>
          <h3
            className="text-transparent stroke-white font-bigNoodle text-void"
            style={{
              WebkitTextStroke: "2px white",
            }}
          >
            {datas.aptitudes.skillz.grosText}
          </h3>
        </section>
        {/* section contenant les cartes */}
        <section className="flex pb-32 gap-20 md:gap-28 lg:gap-52">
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
          className="flex flex-col mr-60"
        >
          {datas.aptitudes.textEndSkills.map((text, index) => (
            <motion.p
              key={index}
              initial={{ x: 100, opacity: 0 }} // Commence hors de la vue à droite
              whileInView={{ x: 0, opacity: 1 }} // Anime vers sa position finale
              viewport={{ once: true, margin: "-50px" }} // Détecte lorsqu'il est dans la vue
              transition={{
                delay: index * 0.3, // Ajoute un délai pour chaque phrase
                type: "spring",
                stiffness: 50,
                damping: 20,
              }}
              className="text-white md:text-[150px] leading-none uppercase text-center font-extrabold w-[120vw]"
            >
              {text}
            </motion.p>
          ))}
        </section>
        <Footer className="-rotate-90 fixed mr-32" classNameTexts="w-[400px]" />
      </section>
    </section>
  );
};

export default Skillz;

