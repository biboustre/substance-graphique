"use client";

import React, { useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import useScrollAnimation from "../../../hooks/use-Scroll-Animation";
import Image from "next/image";
import TitleMain from "../../atoms/TitleMain";

const AperçuProposition: React.FC = () => {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useScrollAnimation(sectionRef, controls);

  const images = [
    { src: "/images/imprimerie/impress-flyer.webp", alt: "Flyer" },
    { src: "/images/imprimerie/impress-affiche.webp", alt: "Affiche" },
    { src: "/images/imprimerie/impress-stickers.webp", alt: "Stickers" },
    { src: "/images/imprimerie/brochure.webp", alt: "Brochure" },
    { src: "/images/imprimerie/adhesifs.webp", alt: "Adhésifs" },
    { src: "/images/imprimerie/impress-packaging.webp", alt: "Packaging" },
    { src: "/images/imprimerie/impress-materiel.webp", alt: "Matériel" },
  ];

  const getFigureClass = (index: number) => {
    switch (index) {
      case 0:
      case 3:
      case 4:
        return "h-[300px] w-full md:h-[30vw] md:w-[45vw]";
      case 1:
      case 2:
      case 5:
        return "h-[350px] w-full md:h-[20vw] md:w-[35vw]  md:mx-auto";
      case 6:
        return "h-[300px] w-full md:h-[30vw] md:w-[45vw] md:col-span-2 md:justify-self-center";
      default:
        return "h-[150px] w-full";
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen mx-auto  bg-pink-800 bg-gradient-to-r from-black/90 to-transparent text-white py-40"
    >
      <Image
        src="/images/imprimerie/bg-aperçu-proposition.webp"
        alt="Background Image"
        width={1920}
        height={1080}
        quality={80}
        loading="lazy"
        className="z-0 absolute w-full h-[700px] lg:h-[1000px] lg:right-60 lg:top-[450px]"
      />
      <motion.section
        initial={{ y: 100 }}
        animate={controls}
        style={{ willChange: "transform" }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
        className="flex flex-col gap-20"
      >
        <TitleMain title="un aperçu de ce que nous pouvons vous proposer" />
        <section className="grid grid-cols-1 gap-4 md:gap-y-16 md:grid-cols-2 px-5 items-center ">
          {images.map((image, index) => (
            <figure
              key={index}
              className={`relative group inline-block ${getFigureClass(index)} `}
            >
              <Image
                src={image.src}
                alt={image.alt}
                layout="fill"
                objectFit="cover"
                quality={80}
                loading="lazy"
                className="rounded-xl"
              />
              <figcaption className="absolute inset-0 w-full flex flex-col items-center justify-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50 rounded-xl">
                <TitleMain
                  className="text-2xl font-bold text-white"
                  title="test titre"
                />
                <p className="text-lg text-white">
                  Texte au survol de l&apos;image
                </p>
              </figcaption>
            </figure>
          ))}
        </section>
        <TitleMain title="vous guider et s'assurer que le produit final correspond exactement à vos attentes" />
      </motion.section>
    </section>
  );
};

export default AperçuProposition;

// // a laglo st raphael vers le palais des sports handball petite porte a gauche parking ya une passerelle et batiment sur ma gauche
