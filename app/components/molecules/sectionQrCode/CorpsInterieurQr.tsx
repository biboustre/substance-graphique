"use client";

import Image from "next/image";
import React from "react";
import datas from "@/app/data/datas";
import SlideUpReveal from "@/app/features/SlideUpReveal";

function CorpsInterieurQr() {
  return (
    <SlideUpReveal
      className="py-36 parallaxe2"
      style={{ backgroundImage: "url('/images/wave ok.webp')" }}
    >
      <h1 className="text-4xl pb-20 font-bold md:text-4xl text-white text-center ">
        {datas.qrCode.personnalisezQrCodes.title}
      </h1>
      <section className="flex flex-col items-center gap-5 justify-center md:flex-row ">
        {datas.qrCode.personnalisezQrCodes.images.map((image, index) => (
          <figure key={index} className="relative hover:scale-125 duration-300 ease-in-out">
            <Image
              src={image.src}
              alt={image.alt}
              width={image.size.width}
              height={image.size.height}
              quality={80}
              loading="lazy"
              className="block md:hidden"
            />
            <Image
              src={image.src}
              alt={image.alt}
              width={image.desktopSize.width}
              height={image.desktopSize.height}
              quality={80}
              loading="lazy"
              className="hidden md:block"
            />
          </figure>
        ))}
      </section>
    </SlideUpReveal>
  );
}

export default CorpsInterieurQr;
