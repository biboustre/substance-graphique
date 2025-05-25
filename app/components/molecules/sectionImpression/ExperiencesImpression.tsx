"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import data from "@/app/data/datas";

interface InfoProps {
  number: number;
  text: string;
  index: number;
}

const InfoSection: React.FC<InfoProps> = ({ number, text, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.9 });
  const [currentNumber, setCurrentNumber] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  // Durée commune pour tous les compteurs (en ms)
  const duration = 1500;

  useEffect(() => {
    if (!isInView || hasAnimated) return;

    let startTimestamp: number | null = null;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);
      const value = Math.floor(progress * number);

      setCurrentNumber(progress === 1 ? number : value);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setHasAnimated(true); // On bloque les prochaines animations
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, number, duration, hasAnimated]);

  return (
    <section ref={ref} className="flex flex-col items-center justify-center">
      <motion.h1
        className="text-6xl md:mr-6"
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
      >
        <span className="text-purple-300">+</span>
        {currentNumber}
        {index === 0 && <span className="text-white"> ans</span>}
      </motion.h1>
      <p className="md:text-[18px] max-w-[250px] text-violet-300 tracking-widest lg:max-w-[160px]  2xl:text-[22px] text-center">
        {text}
      </p>
    </section>
  );
};

function ExperiencesImpression() {
  const infos = data.impression.citation.ifnfos;

  return (
    <section className="w-full uppercase flex flex-col items-center justify-center gap-20 text-white font-bigNoodle tracking-wider md:flex-row">
      {infos.map((info, index) => (
        <InfoSection
          key={index}
          number={Number(info.number)}
          text={info.text}
          index={index} // Passer l'index pour le texte "ans"
        />
      ))}
    </section>
  );
}

export default ExperiencesImpression;
