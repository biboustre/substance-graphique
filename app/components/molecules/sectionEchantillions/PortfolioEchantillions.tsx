import React from "react";
import CardsPortfolioEchantillion from "./CardsPortfolioEchantillion";
import data from "@/app/data/datas";

function PortfolioEchantillions() {
  return (
    <section
      className="relative text-white py-32 parallaxe2 bg-black"
      // style={{
      //   backgroundImage: `url('${data.impression.aperçuProposition.bgSrc}')`,
      // }}
    >
      <h1 className=" font-bigNoodle uppercase text-center  mb-24">
        <span className="text-5xl bg-gradient-to-r from-pink-600 via-pink-300 to-purple-600 bg-clip-text text-transparent md:text-6xl xl:text-7xl">
          Découvrez notre
        </span>{" "}
        <br />{" "}
        <span className="text-6xl md:text-7xl xl:text-8xl bg-gradient-to-r from-pink-600 via-pink-300 to-purple-600 bg-clip-text text-transparent">
          portfolio
        </span>
      </h1>
      <section className="relative grid grid-cols-1 justify-center gap-y-14 md:gap-y-36 px-1  py-20 md:px-10 lg:px-32 xl:px-48 max-w-[1500px] 2xl:max-w-[1900px] mx-auto">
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
    </section>
  );
}

export default PortfolioEchantillions;
