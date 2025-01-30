"use client";

import React, { useRef } from "react";
import SubtitleMain from "../../atoms/SubtitleMain";
import TitleMain from "../../atoms/TitleMain";
import dataTextes from "@/app/data/dataTextes";
import Accordéon from "@/app/features/accordéon/Accordéon";
import { motion, useAnimation } from "framer-motion";
import useScrollAnimation from "@/app/hooks/useScrollAnimation";

function TheSolution() {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useScrollAnimation(sectionRef, controls);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen bg-pink-800 bg-gradient-to-r from-black/80 to-transparent text-white pt-16 px-"
    >
      <motion.section
        style={{ willChange: "transform" }}
        initial={{ y: 100 }}
        animate={controls}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
      >
        <SubtitleMain
          subtitle={dataTextes.impression.solution.subtitle}
          className="text-center font-bigNoodle"
        />
        <TitleMain
          title={dataTextes.impression.solution.title}
          className="text-fuchsia-300"
        />
        <p className="text-center py-20 font-bold text-xl">
          {dataTextes.impression.solution.text}
        </p>
      </motion.section>

      <motion.section
        style={{ willChange: "transform" }}
        initial={{ y: 100 }}
        animate={controls}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
        className="sm:px-10"
      >
        {dataTextes.impression.solution.accordéons.map((accordéon, index) => (
          <Accordéon
            key={index}
            title={accordéon.title}
            content={accordéon.content}
          />
        ))}
      </motion.section>
    </section>
  );
}

export default TheSolution;
