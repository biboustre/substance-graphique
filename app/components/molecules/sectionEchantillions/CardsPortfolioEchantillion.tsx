"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import TitleMain from "../../atoms/titles/TitleMain";

interface CardsPortfolioEchantillionProps {
  src: string;
  alt?: string;
  title: string;
  text: string;
  href?: string;
  number: number;
  index: number; // Ajout de l'index pour alterner les positions
}

function CardsPortfolioEchantillion({
  src,
  alt = "",
  title,
  text,
  href = "",
  number,
  index,
}: CardsPortfolioEchantillionProps) {
  // Détermine si la carte doit être alignée à gauche ou à droite
  const isLeft = index % 2 === 0;

  return (
    <motion.figure
      className={`relative group inline-block cursor-pointer rounded-xl w-full h-[300px] hover:rounded-none md:h-[35vw] md:w-[60vw] max-w-[700px] max-h-[470px] hover-cards ${
        isLeft ? "mr-auto" : "ml-auto"
      }`} // Aligne à gauche ou à droite
      initial={{ opacity: 0, y: -50 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 0.95 }}
      viewport={{ once: true, amount: 0 }}
      transition={{
        opacity: { duration: 3, delay: 0.5 },
        scale: { duration: 0.4 },
      }}
    >
      <Link
        href={href}
        className="size-full inline-block hover-cards relative overflow-hidden"
      >
        <figure className="">
          <Image
            src={src}
            alt={alt}
            fill
            quality={100}
            loading="lazy"
            className="rounded-xl object-cover duration-500 group-hover:scale-110 hover:rounded-none"
          />
        </figure>

        {/* Figcaption avec position alternée */}
      </Link>
      <figcaption
        className={`absolute overflow-hidden  inset-0  text-center rounded-xl hover:rounded-none flex items-center ${
          isLeft
            ? "md:right-[-45%] md:justify-end md:text-right" // Position à gauche
            : "md:left-[-40%] md:justify-start md:text-left" // Position à droite
        }`}
      >
        <div
          className={`p-5 text-white rounded-xl  ${
            isLeft ? "text-right" : "text-left"
          }`}
        >
          <span className="inline-block text-3xl font-bold">{number}</span>
          <TitleMain
            className="text-2xl font-bold text-white tracking-wider"
            title={title}
          />
          <p className="text-lg text-white">{text}</p>
        </div>
      </figcaption>
    </motion.figure>
  );
}

export default CardsPortfolioEchantillion;
