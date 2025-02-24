"use client";

import TitleMain from "../../../atoms/TitleMain";
import CardsAperçuProposition from "./CardsAperçuProposition";
import data from "@/app/data/datas";
import SlideUpReveal from "@/app/features/SlideUpReveal";

const AperçuProposition: React.FC = () => {

  return (
    <SlideUpReveal
      className="relative min-h-screen mx-auto  bg-pink-800 bg-gradient-to-r from-black/90 to-transparent text-white py-40"
      src="/images/imprimerie/bg-aperçu-proposition.webp"
      alt="Background Image"
      classNameMain="flex flex-col gap-20"
    >
      <TitleMain title="un aperçu de ce que nous pouvons vous proposer" />
      <section className="grid grid-cols-1 gap-4 md:gap-y-16 md:grid-cols-2 px-5 items-center ">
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
      </section>
      <TitleMain title="vous guider et s'assurer que le produit final correspond exactement à vos attentes" />
    </SlideUpReveal>
  );
};

export default AperçuProposition;