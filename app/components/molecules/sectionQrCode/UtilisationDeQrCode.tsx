"use client";

import React, { useRef, useState } from "react";
import Btn from "../../atoms/buttons/Btn";
import Image from "next/image";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import data from "@/app/data/datas";

function UtilisationDeQrCode() {
  const sliderRef = useRef<Slider | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null); // Référence pour le conteneur défilable
  const [activeButton, setActiveButton] = useState<number | null>(null); // État pour suivre le bouton actif

  const handleBtnClick = (index: number) => {
    setActiveButton(index); // Met à jour le bouton actif
    if (sliderRef.current) {
      sliderRef.current.slickGoTo(index);
    }
  };

  // Gestionnaire pour convertir le défilement vertical en horizontal
  const handleWheel = (event: React.WheelEvent) => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft += event.deltaY; // Déplace horizontalement
    }
  };

  // Désactive le défilement vertical de la page
  const disablePageScroll = () => {
    document.body.style.overflow = "hidden";
  };

  // Réactive le défilement vertical de la page
  const enablePageScroll = () => {
    document.body.style.overflow = "auto";
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <section className="text-white bg-black py-28 border-y-2 px-3 md:px-10">
      <section className="max-w-[1500px] mx-auto md:px-5">
        <h1 className="text-3xl font-bold pb-14">
          Utilisations courantes de QR Codes
        </h1>
        <p className="text-xl text-slate-400 pb-6">
          Différentes solutions s&apos;offrent à vous, voici ici quelques
          exemples,
        </p>

        <section
          ref={scrollContainerRef}
          onWheel={handleWheel}
          onMouseEnter={disablePageScroll}
          onMouseLeave={enablePageScroll}
          className="flex justify-center overflow-x-auto hide-scrollbar whitespace-nowrap lg:justify-start gap-5 mb-10"
        >
          {data.qrCode.sliderQrCode.map((btn, index) => (
            <Btn
              key={btn.id}
              className={`rounded-full w-44 border py-3 px-5 text-xl font-bigNoodle flex items-center justify-center gap-3 md:w-auto ${
                activeButton === index
                  ? "bg-white text-black" // Styles pour le bouton actif
                  : "bg-black text-white" // Styles pour les autres boutons
              }`}
              onClick={() => handleBtnClick(index)}
            >
              <Image
                className={`${
                  activeButton === index ? "bg-black rounded-full " : ""
                }`}
                src={btn.iconSrc}
                alt={btn.title}
                width={25}
                height={25}
              />
              <span>{btn.title}</span>
            </Btn>
          ))}
        </section>

        <Slider ref={sliderRef} {...settings} className="">
          {data.qrCode.sliderQrCode.map((item) => (
            <section key={item.id} className="sm:p-4 md:pt-0 h-auto lg:px-28">
              <figure className="mx-auto md:w-1/2">
                <Image
                  src={item.imgSrc}
                  alt={item.alt}
                  width={500}
                  height={500}
                  className="mx-auto"
                  loading="lazy"
                />
              </figure>

              <aside className=" md:w-1/2 xl:pt-28">
                <section className="flex items-center border-b-2 pb-4 mt-4 md:mt-0">
                  <h2 className="text-3xl font-bold  uppercase font-bigNoodle tracking-wider md:text-4xl 2xl:text-5xl">
                    {item.title}
                  </h2>
                  <Image
                    src={item.iconSrc}
                    alt={item.altIcon}
                    width={50}
                    height={50}
                    className="mx-auto h-[45px] w-[45px] 2xl:h-[60px] 2xl:w-[60px]"
                    loading="lazy"
                  />
                </section>
                <h3 className="text-xl  mt-8 mb-6 font-bold sm:text-2xl">
                  {item.subtitle}
                </h3>
                <span className="text-base mt-4 text-slate-200 lg:text-[18px] 2xl:text-xl">
                  {item.text}
                </span>
              </aside>
            </section>
          ))}
        </Slider>
      </section>
      <style jsx global>{`
        .slick-slide > div > section {
          display: flex !important;
          flex-direction: row-reverse;
          justify-content: center;
          align-items: center;
        }
        @media (max-width: 768px) {
          .slick-slide > div > section {
            display: flex !important;
            flex-direction: column;
            justify-content: center;
            align-items: center;
          }
        }
          @media (min-width: 1280px) {
            .slick-slide > div > section {
              align-items: flex-start;
            }
          }
      }
      `}</style>
    </section>
  );
}

export default UtilisationDeQrCode;
