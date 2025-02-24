import dataTextes from "@/app/data/dataTextes";
import Image from "next/image";
import React from "react";
import TitleMain from "../../atoms/TitleMain";
import Btn from "../../atoms/buttons/Btn";

function EchantillonsPortfolio() {
  return (
    <section className="h-[650px] relative">
      <Image
        src={dataTextes.processus.echantillonPortfolio.bgSrc}
        alt="Liberez votre potentiel"
        style={{ objectFit: "cover" }}
        fill
        quality={80}
        loading="lazy"
        className="-z-10 absolute"
      />
      <section className="flex flex-col items-center justify-center gap-10 h-full text-white md:px-32">
        <section className="flex flex-col items-center">
          <TitleMain
            title={dataTextes.processus.echantillonPortfolio.title}
            className="md:text-9xl"
          />
          <h2 className="font-bigNoodle text-5xl">PORTFOLIO</h2>
        </section>
        <p className="text-xl md:text-3xl font-bold text-center">
          {dataTextes.processus.echantillonPortfolio.text}
        </p>
        <Btn className="text-white border px-4 py-2 rounded-full text-4xl">
          Analyser
        </Btn>
      </section>
    </section>
  );
}

export default EchantillonsPortfolio;
