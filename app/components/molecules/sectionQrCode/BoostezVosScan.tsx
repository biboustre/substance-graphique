"use client";

import Image from "next/image";
import React, { useState } from "react";
import data from "@/app/data/datas";
import SlideUpReveal from "@/app/features/SlideUpReveal";

function BoostezVosScan() {
  const text = useState<boolean>(false);
  return (
    <SlideUpReveal
      style={{
        backgroundImage: "url('/images/QR/background boostez qr.webp')",
      }}
      alt="image de fond vague rouge"
      className="pb-28 pt-16 text-center flex flex-col gap-10 text-white parallaxe2"
    >
      <h1 className="text-4xl font-bold md:text-[70px] tracking-wider pb-20 text-center font-bigNoodle">
        {data.qrCode.boostezVosScan.title}
      </h1>
      <section className="flex flex-col gap-14 items-center justify-center md:flex-row md:items-start">
        {data.qrCode.boostezVosScan.images.map((img, index) => (
          <section
            key={index}
            className="flex flex-col items-center justify-center gap-5"
          >
            <figure
              key={index}
              className={`flex flex-col items-center justify-center gap-5 
                ${index === 1 || index === 3 ? "md:pt-10 lg:pt-10 " : ""} ${index === 2 && "md:pt-"}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={index === 1 || index === 3 ? 100 : 150}
                height={index === 1 || index === 3 ? 100 : 150}
                loading="lazy"
                quality={80}
                className={`${
                  index === 2
                    ? "md:w-[150px] md:h-[150px] md:hover:scale-125 lg:hover:scale-150 duration-300 ease-in-out"
                    : index === 0 || index === 4
                    ? "md:w-[100px] md:h-[100px]"
                    : ""
                }`}
              />
            </figure>
            {text ? (
              <figcaption>
                <p className="uppercase font-bigNoodle text-3xl lg:text-2xl tracking-wider max-w-[180px]">
                  {img.text}
                </p>
              </figcaption>
            ) : null}
          </section>
        ))}
      </section>
    </SlideUpReveal>
  );
}

export default BoostezVosScan;