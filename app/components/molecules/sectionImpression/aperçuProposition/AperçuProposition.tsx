"use client";

import TitleMain from "../../../atoms/titles/TitleMain";
import CardsAperçuProposition from "./CardsAperçuProposition";
import data from "@/app/data/datas";

const AperçuProposition: React.FC = () => {
  return (
    <section
      className="relative bg-gradient-to-r from-black via-[#4a0d2e] to-[#581c34]  text-white py-32 parallaxe2"
      style={{
        backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.8), rgba(74, 13, 46, 0.8), rgba(88, 28, 52, 0.8)), url('${data.impression.aperçuProposition.bgSrc}')`,
      }}
    >
      <TitleMain
        className="mb-20"
        title="un aperçu de ce que nous pouvons vous proposer"
      />
      <section className="flex flex-wrap justify- items-center px-0 py-20 gap-28 max-w-[2300px] md:px-20 mx-auto">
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
      <TitleMain
        className="mt-28 max-w-[840px] mx-auto text-center"
        title="vous guider et s'assurer que le produit final correspond exactement à vos attentes"
      />
    </section>
  );
};

export default AperçuProposition;
