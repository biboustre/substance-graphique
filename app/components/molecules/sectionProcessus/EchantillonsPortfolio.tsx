import data from "@/app/data/datas";
// import Image from "next/image";
import React from "react";
import TitleMain from "../../atoms/titles/TitleMain";
import AnimatedLink from "../AnimatedLink";

function EchantillonsPortfolio() {
  return (
    <section
      className="h-auto relative parallaxe2"
      style={{
        backgroundImage:
          "url('/images/processus/background-echantillons-portfolio.webp')",
      }}
    >
      <section className="flex flex-col items-center pt-16 pb-28 gap-14 h-full text-white ">
        <section className="flex flex-col items-center">
          <TitleMain
            title={data.processus.echantillonPortfolio.title}
            className="md:text-9xl"
          />
          <h2 className="font-bigNoodle text-5xl md:text-7xl">PORTFOLIO</h2>
        </section>
        <p className="text-2xl md:text-3xl 2xl:text-4xl max-w-[600px] md:max-w-[700px] font-montserrat font-bold text-center px-2 sm:px-0 2xl:max-w-[900px]">
          {data.processus.echantillonPortfolio.text}
        </p>
        <AnimatedLink
          href="/echantillions"
          className="px-4 pb-3 pt-2 border-2 text-center text-white text-2xl font-montserrat tracking-wider font-bold rounded-full  hover:bg-white hover:text-black"
        >
          Analyser
        </AnimatedLink>
      </section>
    </section>
  );
}

export default EchantillonsPortfolio;