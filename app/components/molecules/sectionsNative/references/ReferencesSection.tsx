import React from "react";
import Carrousel from "@/app/features/carrousel/Carrousel";
import dataTextes from "@/app/data/dataTextes";

const ReferencesSection: React.FC = () => {
  const { title, images } = dataTextes.home.references;

  const customSettings = {
    dots: false,
    slidesToShow: 7,
    centerPadding: "10%",
    autoplaySpeed: 0, 
    speed: 2000, 
    cssEase: "linear", 
    infinite: true, 
    responsive: [
      {
        breakpoint: 2000,
        settings: {
          slidesToShow: 5,
          centerPadding: "0",
        },
      },
      {
        breakpoint: 900,
        settings: {
          slidesToShow: 5,
          centerPadding: "0",
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 3,
          centerPadding: "0",
        },
      },
    ],
  };

  return (
    <section className="overflow-hidden h-[80vh] bg-black flex flex-col justify-center  py-">
      <h1 className="text-5xl text-center md:text-7xl uppercase font-bigNoodle text-white">
        {title}
      </h1>
      <Carrousel images={images} settings={customSettings} />
    </section>
  );
};

export default ReferencesSection;