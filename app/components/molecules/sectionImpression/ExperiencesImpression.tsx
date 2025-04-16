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
  const ref = useRef(null); // Référence pour observer la section
  const isInView = useInView(ref, { amount: 0.9 }); // Utilisez 'amount' au lieu de 'threshold'
  const [currentNumber, setCurrentNumber] = useState(0); // État pour le compteur

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 500; // Durée totale de l'animation en millisecondes
      const increment = Math.ceil(number / (duration / 16)); // Incrément basé sur 60 FPS

      const interval = setInterval(() => {
        start += increment;
        if (start >= number) {
          setCurrentNumber(number); // Atteint la valeur finale
          clearInterval(interval); // Arrête l'intervalle
        } else {
          setCurrentNumber(start); // Met à jour le compteur
        }
      }, 16); // 16 ms pour correspondre à ~60 FPS

      return () => clearInterval(interval); // Nettoyage
    }
  }, [isInView, number]);

  return (
    <section ref={ref} className="flex flex-col items-center justify-center">
      {/* Animation du compteur */}
      <motion.h1
        className="text-6xl"
        initial={{ opacity: 1 }} // Toujours visible
        animate={{
          opacity: 1, // Pas d'animation d'opacité
        }}
      >
        <span className="text-purple-300">+</span>
        {currentNumber}
        {index === 0 && <span className="text-white"> ans</span>}
      </motion.h1>
      <p className="md:text-[18px] max-w-[250px] text-violet-300 tracking-widest font-semibold 2xl:text-[22px] text-center">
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
