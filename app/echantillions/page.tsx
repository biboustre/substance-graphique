import React from "react";
import data from "@/app/data/datas";
import BannerMain from "@/app/components/molecules/banner/BannerMain";
import CardsAperçuProposition from "../components/molecules/sectionImpression/aperçuProposition/CardsAperçuProposition";

function Echantillion() {
  return (
    <>
      <BannerMain
        title={data.echantillions.banner.title}
        bgSrc={data.echantillions.banner.bgSrc}
        classNameBgSrc="object-center"
      />
      <section className="grid grid-cols-1 gap-4 md:gap-y-16 md:grid-cols-2 px-5 items-center ">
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
    </>
  );
}

export default Echantillion;
