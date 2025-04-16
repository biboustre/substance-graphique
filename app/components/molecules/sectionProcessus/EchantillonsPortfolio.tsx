import data from "@/app/data/datas";
// import Image from "next/image";
import React from "react";
import TitleMain from "../../atoms/titles/TitleMain";
import Btn from "../../atoms/buttons/Btn";

function EchantillonsPortfolio() {
  return (
    <section
      className="h-auto relative parallaxe2"
      style={{
        backgroundImage:
          "url('/images/native/background echantillons portfolio.webp')",
      }}
    >
      {/* <Image
        src={data.processus.echantillonPortfolio.bgSrc}
        alt="Liberez votre potentiel"
        style={{ objectFit: "cover" }}
        fill
        quality={80}
        loading="lazy"
        className="-z-10 absolute"
      /> */}
      <section className="flex flex-col items-center pt-20 pb-28 gap-14 h-full text-white md:px-32">
        <section className="flex flex-col items-center">
          <TitleMain
            title={data.processus.echantillonPortfolio.title}
            className="md:text-9xl"
          />
          <h2 className="font-bigNoodle text-5xl">PORTFOLIO</h2>
        </section>
        <p className="text-xl md:text-3xl 2xl:text-4xl font-semibold text-center">
          {data.processus.echantillonPortfolio.text}
        </p>
        <Btn
          href="/echantillions"
          className="px-4 py-3 border-2 text-center text-white text-3xl font-bold rounded-full  mt-10 2xl:mt-20 hover:bg-white hover:text-black"
        >
          Analyser
        </Btn>
      </section>
    </section>
  );
}

export default EchantillonsPortfolio;
