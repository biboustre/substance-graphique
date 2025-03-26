"use client";

import React from "react";
import data from "@/app/data/datas";
import CardsAperçuProposition from "../sectionImpression/aperçuProposition/CardsAperçuProposition";
import TitleMain from "../../atoms/titles/TitleMain";

function AperçuPortfolio() {
  return (
    <section className="bg-black/70 py-20 ">
      <TitleMain
        title={data.echantillions.title}
        className="bg-gradient-to-r from-pink-500 to-yellow-500 bg-clip-text text-transparent"
      />
      <section className="grid grid-cols-1 gap-4 md:gap-y-16 md:grid-cols-2 px-5 py-32 items-center max-w-[1700px] mx-auto">
        {data.echantillions.contentCards.map((card, index) => (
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
    </section>
  );
}

export default AperçuPortfolio;
