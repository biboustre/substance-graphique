'use client';

import React from "react";
import Carousel from "@/app/features/Carrousel";
import data from "@/app/data/datas";
import SlideUpReveal from "@/app/features/SlideUpReveal";
import TitleMain from "../../atoms/titles/TitleMain";

interface RetourExperiencesProps {
  className?: string;
}

const RetourExperiences: React.FC<RetourExperiencesProps> = ({ className }) => {
  const texts = data.home.retourExperiences.textes.map((item) => item.text);

 

  return (
    <SlideUpReveal className="bg-black">
      <section
        className={`overflow-hidden h-auto flex flex-col gap-20 py-20  ${className}`}
      >
        <TitleMain title='retour d&apos;expériences' className="text-white" />
        <Carousel texts={texts} />
      </section>
    </SlideUpReveal>
  );
};

export default RetourExperiences;
