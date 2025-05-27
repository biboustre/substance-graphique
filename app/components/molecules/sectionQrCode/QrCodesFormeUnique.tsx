"use client";

import data from "@/app/data/datas";
import SlideUpReveal from "@/app/features/SlideUpReveal";
import Image from "next/image";
import React from "react";

function QrCodesFormeUnique() {
  return (
    <>
      <SlideUpReveal
        className="parallaxe2"
        style={{ backgroundImage: "url('/images/QR/section formes qr.webp')" }}
      >
        <section className="py-28 text-white text-center flex flex-col gap-20">
          <h1 className="text-[25px] font-bold md:text-4xl font-montserrat  2xl:text-[50px]">
            {data.qrCode.qrCodesFormeUnique.title}
          </h1>
          {/* <figure className="flex flex-wrap justify-center items-center gap-10 md:gap-20 md:flex-row md:justify-center lg:gap-36"> */}
          <figure className="grid grid-cols-2 mx-auto gap-5 sm:gap-20 md:grid-cols-4">
            {data.qrCode.qrCodesFormeUnique.images.map((img, index) => (
              <Image
                key={index}
                src={img.src}
                alt={img.alt}
                width={120}
                height={120}
                loading="lazy"
                quality={80}
                className="sm:w-[160px] sm:h-[160px] lg:w-[160px] lg:h-[160px] hover:scale-125 duration-300 ease-in-out"
              />
            ))}
          </figure>
        </section>
      </SlideUpReveal>
    </>
  );
}

export default QrCodesFormeUnique;
