import React from "react";
import datas from "../../../data/datas";
import Image from "next/image";
import CardsSkills from "./CardsSkills";

const Skillz = () => {
  return (
    <section className="relative h-auto">
      <Image
        src={datas.aptitudes.skillz.bgSrc}
        alt={datas.aptitudes.skillz.alt}
        fill
        className="object-cover -z-10"
        loading="lazy"
        quality={80}
      />
      <section className="pt-20 pb-32 flex overflow-x-auto gap-48 items-center hide-scrollbar">
        <section className="text-white uppercase  pl-5 lg:pl-32">
          <h1 className="text-5xl md:text- lg:text-[130px] font-bold leading-none tracking-wider">
            {datas.aptitudes.skillz.title}
          </h1>
          <h2 className="text-2xl md:text- lg:text-[50px] font-extralight max-w-[550px] leading-none tracking-wider pt-8">
            {datas.aptitudes.skillz.subtitle}
          </h2>
          <h3
            className="text-transparent stroke-white font-bigNoodle text-void"
            style={{
              WebkitTextStroke: "2px white",
            }}
          >
            {datas.aptitudes.skillz.grosText}
          </h3>
        </section>
        <section className="flex gap-20 md:gap-28">
          {datas.aptitudes.cardsSkills.map((card, index) => (
            <CardsSkills
              key={index}
              src={card.src}
              alt={card.alt}
              title={card.title}
              number={card.number}
            />
          ))}
        </section>
      </section>
    </section>
  );
};

export default Skillz;