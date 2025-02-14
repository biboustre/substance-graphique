import React from "react";
import Image from "next/image";
import dataTextes from "../../../../data/dataTextes";
import CardInfoQR from "./CardInfoQR";

function SectionCardInfoQR() {
  return (
    <section className="h-auto relative py-28">
      <Image
        src={dataTextes.qrCode.sectionCardInfoQR.bgSrc}
        alt={dataTextes.qrCode.sectionCardInfoQR.bgSrc}
        objectFit="cover"
        layout="fill"
        loading="lazy"
        className="-z-10"
      />
      <Image
        src={dataTextes.qrCode.sectionCardInfoQR.imgSrc}
        alt={dataTextes.qrCode.sectionCardInfoQR.imgSrc}
        width={500}
        height={500}
        loading="lazy"
        className="absolute -z-10 inset-0 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
        />
      <section className="grid grid-cols-1 md:grid-cols-2 gap-y-10 justify-center items-center">
        {dataTextes.qrCode.sectionCardInfoQR.cards.map((card, index) => (
          <CardInfoQR
            key={index}
            iconSrc={card.iconSrc}
            altIconSrc={card.altIcon}
            title={card.title}
            text={card.text}
            // className="m-0 p-0" 
          />
        ))}
      </section>
    </section>
  );
}

export default SectionCardInfoQR;
