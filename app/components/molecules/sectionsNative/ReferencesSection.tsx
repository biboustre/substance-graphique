"use client";

import React from "react";
import Carrousel from "@/app/features/Carrousel";
import data from "@/app/data/datas";
import TitleMain from "../../atoms/titles/TitleMain";
import SlideUpReveal from "@/app/features/SlideUpReveal";

const ReferencesSection: React.FC = () => {
  const customSettings = {
    dots: false,
    slidesToShow: 7,
    centerPadding: "10%",
    autoplaySpeed: 0,
    slidesToScroll: 1,
    speed: 2000,
    cssEase: "linear",
    centerMode: false,
    responsive: [
      {
        breakpoint: 2000,
        settings: {
          slidesToShow: 5,
          centerPadding: "0",
          // centerMode: false,

        },
      },
      {
        breakpoint: 900,
        settings: {
          slidesToShow: 5,
          centerPadding: "0",
          // centerMode: false,

        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 3,
          centerPadding: "0",
          centerMode: false,
        },
      },
    ],
  };

  return (
    <SlideUpReveal className="overflow-hidden h-auto bg-ref flex flex-col justify-center  pt-10 relative z-hear">
      <TitleMain
        title={data.home.references.title}
        className="2xl:py-10 text-white"
      />
      <Carrousel
        images={data.home.references.images}
        settings={customSettings}
      />
    </SlideUpReveal>
  );
};

export default ReferencesSection;
