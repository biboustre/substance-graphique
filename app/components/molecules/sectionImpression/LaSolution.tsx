"use client";

import React from "react";
import SubtitleMain from "../../atoms/SubtitleMain";
import TitleMain from "../../atoms/titles/TitleMain";
import data from "@/app/data/datas";
import Accordéon from "@/app/features/Accordéon";
// import Image from "next/image";
import Btn from "../../atoms/buttons/Btn";
import SlideUpReveal from "@/app/features/SlideUpReveal";
import ScrollingText from "@/app/features/ScrollingText";

function TheSolution() {
  return (
    <SlideUpReveal
      className="relative h-auto  text-white parallaxe2 "
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(0, 0, 0, 0.8), rgba(74, 13, 46, 0.8), rgba(88, 28, 52, 0.8)), url("/images/imprimerie/fond-sushi.webp")',
      }}
    >
      <section className="flex flex-col items-center justify-center w-full pt-28"
      >
        <section>
          <SubtitleMain
            subtitle={data.impression.solution.subtitle}
            className="text-center font-bigNoodle font-normal px-3 md:px-0 md:text-[35px] lg:text-[50px]"
          />
          <TitleMain
            title={data.impression.solution.title}
            className="text-fuchsia-300 md:text-[75px] lg:text-[130px]"
          />
          <h3 className="text-center py-20 font-bold text-xl px-2 md:px-0 lg:text-4xl 2xl:text-5xl">
            {data.impression.solution.text}
          </h3>
        </section>

        <section className="sm:px-10">
          {data.impression.solution.accordéons.map((accordéon, index) => (
            <Accordéon
              key={index}
              title={accordéon.title}
              content={accordéon.content}
              className="w-[90%] md:w-full mx-auto py-"
              classContainerTitle="gap-3"
              classNameTitle="sm:text-lg md:text-2xl 2xl:text-3xl"
              subtitle={accordéon.subtitle}
            />
          ))}
        </section>
        <Btn
          href="/contact"
          className=" mt-24 py-3 px-5 rounded-full font-bold font-bigNoodle text-3xl tracking-wider border-2 hover:text-black hover:bg-white transition duration-300 hover:scale-110"
        >
          DEVIS GRATUIT
        </Btn>
        <ScrollingText
          text="- laboratoire créatif substance graphique"
          className="mt-20"
        />
      </section>
    </SlideUpReveal>
  );
}

export default TheSolution;
