

import TitleMain from "@/app/components/atoms/TitleMain";
import Image from "next/image";
import React from "react";
import data from "@/app/data/datas";

const CardsAperçuProposition = () => {
  const getFigureClass = (index: number) => {
    switch (index) {
      case 0:
      case 3:
      case 4:
        return "h-[300px] w-full md:h-[30vw] md:w-[45vw]";
      case 1:
      case 2:
      case 5:
        return "h-[350px] w-full md:h-[20vw] md:w-[35vw]  md:mx-auto";
      case 6:
        return "h-[300px] w-full md:h-[30vw] md:w-[45vw] md:col-span-2 md:justify-self-center";
      default:
        return "h-[150px] w-full";
    }
  };

  return (
    <>
      {data.impression.aperçuProposition.contentCards.map((card, index) => (
        <figure
          key={index}
          className={`relative group inline-block ${getFigureClass(index)} `}
        >
          <Image
            src={card.src}
            alt={card.alt}
            layout="fill"
            objectFit="cover"
            quality={80}
            loading="lazy"
            className="rounded-xl"
          />
          <figcaption className="absolute inset-0 w-full flex flex-col items-center justify-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50 rounded-xl">
            <TitleMain
              className="text-2xl font-bold text-white"
              title={card.title}
            />
            <p className="text-lg text-white">
              {card.text}
            </p>
          </figcaption>
        </figure>
      ))}
    </>
  );
};

export default CardsAperçuProposition;
