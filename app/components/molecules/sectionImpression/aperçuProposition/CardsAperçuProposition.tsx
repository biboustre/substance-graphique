"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface CardsAperçuPropositionProps {
  index: number;
  src: string;
  alt: string;
  title: string;
  text: string;
  href?: string;
  list?: string[];
}

// modifier le nom en suprimant "proposition"
const CardsAperçuProposition: React.FC<CardsAperçuPropositionProps> = ({
  index,
  src,
  alt,
  title,
  text,
  href = "",
  list ,
}) => {
  const getFigureClass = (index: number) => {
    switch (index) {
      case 0:
      case 3:
      case 4:
        const isEven1 = [0, 3, 4].indexOf(index) % 2 === 0;
        return `h-[300px] w-full md:h-[29vw] md:w-[48vw] max-w-[1200px] 2xl:w-[vw] 2xl:h-[32vw] max-h-[745px] ${
          isEven1 ? "ml-" : "md:pr-8 lg:pr-0"
        }`;
      case 1:
      case 2:
      case 5:
        const isEven = [1, 2, 5].indexOf(index) % 2 === 0;
        return `h-[350px] w-full md:h-[18vw] md:w-[28vw] xl:w-[30vw] 2xl:h-[] 2xl:w-[32vw] max-w-[857px] max-h-[614px] ${
          isEven ? "ml-auto" : "mr-auto"
        }`;
      // return "h-[350px] w-full md:h-[18vw] md:w-[33vw]  max-w-[757px] max-h-[614px]";
      case 6:
        return "h-[300px] w-full max-w-[840px] mx-auto max-h-[510px] md:h-[30vw] md:w-[45vw] md:mt-20 md:col-span-2 md:justify-self-center";
      default:
        return "h-[150px] w-full";
    }
  };

  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const yTransform = useTransform(scrollYProgress, [0, 1], [120, -80]);
  const isScrollReveal = [1, 2, 5].includes(index);
  const y = isScrollReveal ? yTransform : 0;

  return (
    <motion.figure
      ref={ref}
      className={`relative group inline-block cursor-pointer overflow-hidden rounded-md hover:rounded-none ${getFigureClass(
        index
      )}`}
      style={{ y }}
      initial={{ opacity: 0, y: 0 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 0.95 }}
      viewport={{ once: true }}
      transition={{
        opacity: { duration: 2, delay: 0.5 },
        scale: { duration: 0.4 },
      }}
    >
      <Link href={href} className="size-full inline-block hover-cards">
        <motion.figure
          initial={{ scale: 1.2 }} // Zoom initial de l'image
          whileInView={{ scale: 1 }} // Dézoom progressif
          viewport={{ once: true, amount: 0.2 }} // Déclenchement lorsque 50% de l'image est visible
          transition={{ duration: 1.5 }} // Durée de l'animation
          className="relative size-full "
        >
          <Image
            src={src}
            alt={alt}
            fill
            quality={100}
            loading="lazy"
            className="rounded-md object-cover duration-500 group-hover:scale-110 hover:rounded-none "
          />
        </motion.figure>

        <figcaption className="absolute inset-0 flex flex-col items-center justify-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/70 rounded-md hover:rounded-none">
          <h1 className="text-2xl text-white font-bigNoodle uppercase md:text-5xl">
            {title}
          </h1>
          <p
            className={`text- font-montserrat text-white ${
              [0, 3, 4].includes(index)
                ? "px-[10%] text-lg"
                : index === 6
                ? "px-[5%] text-lg"
                : "px-[5%] lg:text-sm"
            } `}
          >
            {text}
          </p>
          {list && list.length > 0 && (
            <ul className="mt-1 flex flex-col items-start">
              {list.map((item, i) => (
                <li key={i} className="flex items-center text-white text-left">
                  <span className="inline-block w-2 h-2 bg-white rounded-full mr-3"></span>
                  {item}
                </li>
              ))}
            </ul>
          )}
        </figcaption>
      </Link>
    </motion.figure>
  );
};

export default CardsAperçuProposition;
