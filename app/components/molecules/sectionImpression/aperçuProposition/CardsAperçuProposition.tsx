"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface CardsAperçuPropositionProps {
  index: number;
  src: string;
  alt: string;
  title: string;
  text: string;
  list?: string[];
}

// modifier le nom en suprimant "proposition"
const CardsAperçuProposition: React.FC<CardsAperçuPropositionProps> = ({
  index,
  src,
  alt,
  title,
  text,
  list,
}) => {
  const getFigureClass = (index: number) => {
    switch (index) {
      case 0:
      case 3:
      case 4:
        const isEven1 = [0, 3, 4].indexOf(index) % 2 === 0;
        return `h-[450px] w-full md:h-[40vw] md:w-[56vw] max-w-[1200px] lg:w-[48vw] lg:h-[32vw] 2xl:w-[vw] 2xl:h-[32vw] max-h-[745px] ${
          isEven1 ? "ml-" : "md:pr- lg:pr-0"
        }`;
      case 1:
      case 2:
      case 5:
        const isEven = [1, 2, 5].indexOf(index) % 2 === 0;
        return `h-[450px] w-full md:h-[31vw] md:w-[38vw] lg:w-[30vw] lg:h-[20vw] 2xl:w-[32vw] max-w-[857px] max-h-[614px] ${
          isEven ? "ml-auto" : "mr-auto"
        }`;
      // return "h-[350px] w-full md:h-[18vw] md:w-[33vw]  max-w-[757px] max-h-[614px]";
      case 6:
        return "h-[450px] w-full max-w-[840px] mx-auto max-h-[510px] md:h-[40vw] md:w-[60vw] md:mt-10 md:col-span-2 md:justify-self-center lg:w-[48vw] lg:h-[32vw]";
      default:
        return "h-[150px] w-full";
    }
  };

  const [isMdUp, setIsMdUp] = useState<boolean>(true);
  const [is2xlUp, setIs2xlUp] = useState<boolean>(false);

  useEffect(() => {
    const checkScreen = () => {
      setIsMdUp(window.innerWidth >= 768);
      setIs2xlUp(window.innerWidth >= 1536);
    };
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const yTransform = useTransform(
    scrollYProgress,
    [0, 1],
    [is2xlUp ? 200 : 120, is2xlUp ? -150 : -80]
  );
  const isScrollReveal = [1, 2, 5].includes(index);
  const y = isScrollReveal && isMdUp ? yTransform : 0;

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
      <section className="size-full relative inline-block hover-cards">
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

        <figcaption className="absolute inset-0 flex flex-col items-center justify-center text-center  rounded-md hover:rounded-none md:px-2">
          <h1 className="text-5xl sm:text-4xl text-white bg-black/60 rounded-xl font-bigNoodle uppercase md:text-3xl xl:text-5xl 2xl:mb-5 group-hover:opacity-0 transition-opacity duration-300">
            {title}
          </h1>
          <section className="absolute inset-0 flex flex-col items-center justify-center text-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-md hover:rounded-none md:px-2">
            <p
              className={`text- font-montserrat text-white text-sm sm:text-base sm:px-10  md:text-xs
               xl:text-base 2xl:text-lg
            `}
            >
              {text}
            </p>
            {list && list.length > 0 && (
              <ul className="mt-1 flex flex-col items-start pl-3 text-sm sm:text-base  md:text-xs xl:text-base 2xl:text-lg">
                {list.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center text-white text-left font-montserrat"
                  >
                    <span className="inline-block w-2 h-2 bg-white rounded-full mr-3"></span>
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </figcaption>
      </section>
    </motion.figure>
  );
};

export default CardsAperçuProposition;
