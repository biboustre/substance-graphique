import TitleMain from "@/app/components/atoms/TitleMain";
import Image from "next/image";
import React from "react";

interface CardsAperçuPropositionProps {
    index: number;
    src: string;
    alt: string;
    title: string;
    text: string;
}

const CardsAperçuProposition: React.FC<CardsAperçuPropositionProps> = ({index, src, alt, title, text}) => {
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
    <figure
          className={`relative group inline-block cursor-default ${getFigureClass(index)} `}
        >
          <Image
            src={src}
            alt={alt}
            layout="fill"
            objectFit="cover"
            quality={80}
            loading="lazy"
            className="rounded-xl"
          />
          <figcaption className="absolute inset-0 w-full flex flex-col items-center justify-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50 rounded-xl">
            <TitleMain
              className="text-2xl font-bold text-white"
              title={title}
            />
            <p className="text-lg text-white">
              {text}
            </p>
          </figcaption>
        </figure>
    </>
  );
};

export default CardsAperçuProposition;
