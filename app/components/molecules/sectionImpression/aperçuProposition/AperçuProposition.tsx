"use client";

import React, { useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import useScrollAnimation from "../../../../hooks/use-Scroll-Animation";
import Image from "next/image";
import TitleMain from "../../../atoms/TitleMain";
import CardsAperçuProposition from "./CardsAperçuProposition";

const AperçuProposition: React.FC = () => {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useScrollAnimation(sectionRef, controls);
  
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
          <CardsAperçuProposition />
        </section>
        <TitleMain title="vous guider et s'assurer que le produit final correspond exactement à vos attentes" />
      </motion.section>
    </section>
  );
};

export default AperçuProposition;
