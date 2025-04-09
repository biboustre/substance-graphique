"use client";

import TitleMain from "../../../atoms/titles/TitleMain";
import CardsAperçuProposition from "./CardsAperçuProposition";
import data from "@/app/data/datas";

const AperçuProposition: React.FC = () => {
  return (
    <section className="relative bg-pink-800 bg-gradient-to-r from-black/90 to-transparent text-white py-32 parallaxe2" style={
      {
        backgroundImage: `url('${data.impression.aperçuProposition.bgSrc}')`,
      }
    }>
      {/* <figure>
        <Image
          src={data.impression.aperçuProposition.bgSrc}
          alt={data.impression.aperçuProposition.alt}
          fill
          quality={80}
          className="object-cover"
        />
      </figure> */}
      <TitleMain
        className="mb-20"
        title="un aperçu de ce que nous pouvons vous proposer"
      />
      <section className="grid grid-cols-1 gap-4 md:gap-y-16 md:grid-cols-2 px-5 items-center py-20">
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
        className="mt-28"
        title="vous guider et s'assurer que le produit final correspond exactement à vos attentes"
      />
    </section>
  );
};

export default AperçuProposition;
