import React from "react";
import TitleMain from "../../atoms/titles/TitleMain";
import CardsPortfolioEchantillion from "./CardsPortfolioEchantillion";
import data from "@/app/data/datas";

function PortfolioEchantillions() {
  return (
    <section
      className="relative text-white py-32 parallaxe2 "
      style={{
        backgroundImage: `url('${data.impression.aperçuProposition.bgSrc}')`,
      }}
    >
      <TitleMain
        className="mb-20"
        title="un aperçu de ce que nous pouvons vous proposer"
      />
      <section className="grid grid-cols-1 justify-center gap-4 md:gap-y-36 px-1  py-20 md:px-10 lg:px-32 xl:px-48 max-w-[1500px] mx-auto">
        {data.echantillions.contentCards.map((card, index) => (
          <CardsPortfolioEchantillion
            key={index}
            src={card.src}
            alt={card.alt}
            title={card.title}
            text={card.text}
            href={card.href}
            number={card.number}
            index={index} // Passer l'index pour la position alternée
          />
        ))}
      </section>
      <TitleMain
        className="mt-28"
        title="vous guider et s'assurer que le produit final correspond exactement à vos attentes"
      />
    </section>
  );
}

export default PortfolioEchantillions;

