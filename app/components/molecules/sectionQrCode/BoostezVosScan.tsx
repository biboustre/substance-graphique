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
      <section className="flex flex-col gap-14 items-center justify-center lg:flex-row">
        {data.qrCode.boostezVosScan.images.map((img, index) => (
          <figure key={index} className="flex flex-col items-center gap-5">
            <Image
              src={img.src}
              alt={img.alt}
              width={150}
              height={150}
              loading="lazy"
              quality={80}
              className={`md:w-[150px] md:h-[150px] xl:w-[200px] xl:h-[200px] ${
                index === 2 ? "hover:scale-150  duration-300 ease-in-out" : ""
              }`}
            />
            {text ? (
              <p className="uppercase font-bigNoodle text-3xl lg:text-2xl tracking-wider xl:w-[180px]">
                {img.text}
              </p>
            ) : null}
          </figure>
        ))}
      </section>
    </SlideUpReveal>
  );
}

export default BoostezVosScan;
