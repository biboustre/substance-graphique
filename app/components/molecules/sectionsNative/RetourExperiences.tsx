import React from "react";
import Carousel from "@/app/features/Carrousel";
import data from "@/app/data/datas";

interface RetourExperiencesProps {
  className?: string;
}

const RetourExperiences: React.FC<RetourExperiencesProps> = ({ className }) => {
  const texts = data.home.retourExperiences.textes.map(
    (item) => item.text
  );

  return (
    <section
      className={`overflow-hidden h-auto flex flex-col gap-20 py-20  ${className}`}
    >
      <h1 className="text-5xl text-center md:text-7xl uppercase font-bigNoodle text-white">
        retour d&apos;expériences
      </h1>
      <Carousel texts={texts} />
    </section>
  );
};

export default RetourExperiences;
