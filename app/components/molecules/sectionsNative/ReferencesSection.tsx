"use client";

import React from "react";
// import Carrousel from "@/app/features/Carrousel";
import Marquee from "react-fast-marquee";
import Image from "next/image"; // Si tu utilises Next.js
import data from "@/app/data/datas";
import TitleMain from "../../atoms/titles/TitleMain";
import SlideUpReveal from "@/app/features/SlideUpReveal";

const ReferencesSection: React.FC = () => {
  // const customSettings = {
  //   dots: false,
  //   slidesToShow: 7,
  //   centerPadding: "10%",
  //   autoplaySpeed: 0,
  //   slidesToScroll: 1,
  //   speed: 2000,
  //   cssEase: "linear",
  //   centerMode: false,
  //   responsive: [
  //     {
  //       breakpoint: 2000,
  //       settings: {
  //         slidesToShow: 5,
  //         centerPadding: "0",
  //         // centerMode: false,

  //       },
  //     },
  //     {
  //       breakpoint: 900,
  //       settings: {
  //         slidesToShow: 5,
  //         centerPadding: "0",
  //         // centerMode: false,

  //       },
  //     },
  //     {
  //       breakpoint: 640,
  //       settings: {
  //         slidesToShow: 3,
  //         centerPadding: "0",
  //         centerMode: false,
  //       },
  //     },
  //   ],
  // };

  return (
    <SlideUpReveal className="overflow-hidden h-auto bg-ref flex flex-col justify-center  pt-10 relative z-hear">
      <TitleMain
        title={data.home.references.title}
        className="2xl:py-10 text-white"
      />
      <Marquee speed={50} gradient={false} pauseOnHover={true} className="py-8">
        {data.home.references.images.map((img, index) => (
          <figure key={index} className="mx-8 flex items-center 2xl:gap-10">
            <Image
              src={img.src}
              alt={img.alt}
              width={120}
              height={120}
              className="object-contain transition duration-300 xl:size-[150px] 2xl:size-[230px]"
            />
          </figure>
        ))}
      </Marquee>
      {/* <Carrousel
        images={data.home.references.images}
        settings={customSettings}
      /> */}
    </SlideUpReveal>
  );
};

export default ReferencesSection;
