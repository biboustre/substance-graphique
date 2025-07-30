"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import TitleMain from "../../atoms/titles/TitleMain";

interface CardsPortfolioEchantillionProps {
  src: string;
  alt?: string;
  title: string;
  text?: string;
  href?: string;
  number: string;
  index: number;
  className?: string; // Ajout de la prop className pour la personnalisation
}

function CardsPortfolioEchantillion({
  src,
  alt = "",
  title,
  href = "",
  number,
  index,
  className = "", // Valeur par défaut pour className
}: CardsPortfolioEchantillionProps) {
  const isLeft = index % 2 === 0;

  // Ref pour la carte
  const cardRef = useRef<HTMLDivElement>(null);

  // Parallax sur l'image
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  // L'image bouge plus vite que la carte (parallax)
  // Ajuste les valeurs pour l'intensité de l'effet
  const imageY = useTransform(scrollYProgress, [0, 1], ["-90px", "90px"]);

  return (
    <motion.section
      ref={cardRef}
      className={`relative group inline-block cursor-pointer rounded-xl w-full h-[220px] hover:rounded-none md:h-[35vw] md:w-[60vw] max-w-[700px] max-h-[470px] hover-cards 2xl:max-w-[1000px] 2xl:max-h-[700px] ${
        isLeft ? "mr-auto" : "ml-auto"
      } ${className}`}
      initial={{ opacity: 0, y: -50 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 0.95 }}
      viewport={{ once: true, amount: 0 }}
      transition={{
        opacity: { duration: 2, delay: 0.5 },
        scale: { duration: 0.4 },
      }}
    >
      <Link
        href={href}
        className="size-full inline-block hover-cards relative rounded-xl group-hover:rounded-none transition-all duration-300 overflow-hidden"
      >
        <motion.section
          initial={{ scale: 1.2 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.5 }}
          className="relative size-full  hover:rounded-none"
        >
          {/* Parallax sur l'image */}
          <motion.figure
            style={{ y: imageY }}
            className="absolute w-[130%] h-[130%] left-[-15%] top-[-15%]"
          >
            <Image
              src={src}
              alt={alt}
              fill
              quality={100}
              loading="lazy"
              className="object-cover duration-500  group-hover:scale-110 hover:rounded-none"
              style={{
                borderRadius: "inherit",
                pointerEvents: "none",
              }}
            />
            {/* <div className={`${index === 6 || index === 5 ? "absolute inset-0  bg-black/30 pointer-events-none" : ""}`}></div> */}
          </motion.figure>
        </motion.section>
      </Link>
      {/* Figcaption avec position alternée */}
      <figcaption
        className={`absolute hidden overflow-hidden inset-0 text-center rounded-xl hover:rounded-none md:flex pt-[10%] 2xl:pt-[18%] ${
          isLeft
            ? "md:right-[-17%] md:justify-end md:text-right"
            : "md:left-[-17%] md:justify-start md:text-left"
        }`}
      >
        <motion.section
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            opacity: { duration: 0.8 },
            y: { duration: 1.2 },
            delayChildren: 0.2,
            staggerChildren: 0.1,
          }}
          className={`p-5 text-white ${
            isLeft
              ? "text-right flex flex-col gap-20 justify-start"
              : "text-left flex flex-col gap-20 justify-start"
          }`}
        >
          <motion.span
            className={`inline-block text-3xl text-gray-500  ${
              isLeft ? "-mr-5" : "-ml-5"
            }`}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {number}
          </motion.span>
          <motion.section
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <TitleMain
              className="text-2xl  text-white tracking-wider 2xl:text-8xl"
              title={title}
            />
          </motion.section>
        </motion.section>
      </figcaption>
    </motion.section>
  );
}

export default CardsPortfolioEchantillion;
