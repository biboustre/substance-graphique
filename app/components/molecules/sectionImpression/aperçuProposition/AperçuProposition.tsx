"use client";

import Image from "next/image";
import TitleMain from "../../../atoms/TitleMain";
import CardsAperçuProposition from "./CardsAperçuProposition";
import data from "@/app/data/datas";
import { motion, useAnimation } from "framer-motion";
import { useRef } from "react";
import useScrollAnimation from "@/app/hooks/use-Scroll-Animation";

const AperçuProposition: React.FC = () => {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useScrollAnimation(sectionRef, controls);

  return (
    <section
      ref={sectionRef}
      className="relative bg-pink-800 bg-gradient-to-r from-black/90 to-transparent text-white"
    >
      <figure>
        <Image
          src={data.impression.aperçuProposition.bgSrc}
          alt={data.impression.aperçuProposition.alt}
          fill
          quality={80}
          className="object-cover"
        />
      </figure>
      <section className="py-28">
        <TitleMain className="-mb-" title="un aperçu de ce que nous pouvons vous proposer" />
        <motion.section
          initial={{ y: 100 }}
          animate={controls}
          style={{ willChange: "transform" }}
          transition={{ type: "spring", stiffness: 50, damping: 20 }}
          className="grid grid-cols-1 gap-4 md:gap-y-16 md:grid-cols-2 px-5 items-center pb-40"
        >
          {data.impression.aperçuProposition.contentCards.map((card, index) => (
            <CardsAperçuProposition
              key={index}
              index={index}
              src={card.src}
              alt={card.alt}
              title={card.title}
              text={card.text}
            />
          ))}
        </motion.section>
        <TitleMain className="mt-28" title="vous guider et s'assurer que le produit final correspond exactement à vos attentes" />
      </section>
    </section>
  );
};

export default AperçuProposition;
