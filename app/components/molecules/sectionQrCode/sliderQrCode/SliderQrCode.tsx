'use client';

import React from "react";
import dataTextes from "@/app/data/dataTextes";
import Carousel from "@/app/features/carrousel/Carrousel";
import ItemsSliderQrCode from "./ItemsSliderQrCode";

function SliderQrCode() {

  return (
    <section className={`overflow-hidden h-auto py-40 bg-black text-white`}>
      <Carousel className="">
        {dataTextes.qrCode.sliderQrCode.map((img, index) => (
          <ItemsSliderQrCode
            key={index}
            title={img.title}
            iconSrc={img.iconSrc}
            altIcon={img.altIcon}
            subtitle={img.subtitle}
            text={img.text}
            imgSrc={img.imgSrc}
            alt={img.alt}
          />
        ))}
      </Carousel>
    </section>
  );
}

export default SliderQrCode;
