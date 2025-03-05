'use client';

import Image from "next/image";
import React, { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

interface CardsSkillsProps {
  src: string;
  alt: string;
  title: string;
  number: number;
}

const CardsSkills: React.FC<CardsSkillsProps> = ({
  src,
  alt,
  title,
  number,
}) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true });

  useEffect(() => {
    if (inView) {
      controls.start({ x: 0 });
    }
  }, [controls, inView]);

  return (
    <motion.figure
      ref={ref}
      className="bg-red-400 h-[250px] w-[250px] md:w-[400px] md:h-[450px] xl:w-[400px] xl:h-[500px] relative overflow-hidden"
      // style={{ backgroundAttachment: "fixed", backgroundSize: "150%", backgroundPosition: "" }}
      animate={controls}
      initial={{ x: -50 }}
      transition={{ type: "spring", stiffness: 50, damping: 20 }}
    >
      <motion.div
        className="w-full h-full"
        style={{ scale: 1.1 }}
        animate={{ x: inView ? 0 : -50 }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover  -z-10"
          loading="lazy"
          quality={80}
        />
      </motion.div>
      <figcaption className="absolute bottom-0 left-0 right-0 p-5 flex justify-between items-center text-white font-bold">
        <h1 className="text-2xl">{title}</h1>
        <span className="border-2 text-3xl w-14 text-center py-2">
          {number}
        </span>
      </figcaption>
    </motion.figure>
  );
};

export default CardsSkills;
