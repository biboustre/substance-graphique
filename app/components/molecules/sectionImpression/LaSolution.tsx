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
      className="relative h-auto bg-pink-800 text-white parallaxe2"
      style={{ backgroundImage: 'url("/images/imprimerie/fond-sushi.webp")' }}
    >
      <section className="flex flex-col items-center justify-center w-full bg-gradient-to-r from-black/90 to-transparent pt-28 ">
        <section>
          <SubtitleMain
            subtitle={data.impression.solution.subtitle}
            className="text-center font-bigNoodle font-normal px-3 md:px-0 md:text-[35px] lg:text-[50px]"
          />
          <TitleMain
            title={data.impression.solution.title}
            className="text-fuchsia-300 md:text-[75px] lg:text-[130px]"
          />
          <h3 className="text-center py-20 font-bold text-xl px-2 md:px-0 lg:text-3xl 2xl:text-4xl">
            {data.impression.solution.text}
          </h3>
        </section>

        <section className="sm:px-10">
          {data.impression.solution.accordéons.map((accordéon, index) => (
            <Accordéon
              key={index}
              title={accordéon.title}
              content={accordéon.content}
              className="w-[90%] md:w-full mx-auto py-4"
              classNameTitle="text-base text-center sm:text-start sm:text-lg md:text-xl"
            />
          ))}
        </section>
        <Btn
          href="/contact"
          className=" mt-24 py-3 px-5 rounded-full font-bold font-bigNoodle text-3xl bg-gradient-to-r from-purple-700 via-pink-200 to-purple-700 tracking-wider"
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
