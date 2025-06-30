"use client";

import React from "react";
import Carousel from "@/app/features/Carrousel";
import TitleMain from "../../atoms/titles/TitleMain";
import { motion } from "framer-motion";

interface RetourExperiencesProps {
  className?: string;
  classContainer?: string;
  texts: string[];
}

const RetourExperiences: React.FC<RetourExperiencesProps> = ({
  className,
  classContainer,
  texts,
}) => {
  const customSettings = {
    responsive: [
      {
        breakpoint: 950,
        settings: {
          slidesToShow: 1,
          centerPadding: "0",
          centerMode: true,
        },
      },
    ],
  };

  return (
    <section className={`${classContainer} bg-black`}>
      <section
        className={`overflow-hidden h-auto flex flex-col gap-20 py-20  ${className}`}
      >
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.05 }}
        >
          <TitleMain title="retour d'expériences" className="text-white" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.18 }}
        >
          <Carousel texts={texts} settings={customSettings} />
        </motion.div>
      </section>
    </section>
  );
};

export default RetourExperiences;