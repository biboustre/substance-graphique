"use client";

import Image from "next/image";
import React from "react";
import data from "@/app/data/datas";
import SlideUpReveal from "@/app/features/SlideUpReveal";

function CreezQrCodeEtLogo() {
  return (
    <SlideUpReveal className="parallaxe2" style={{ backgroundImage: "url('/images/wave ok.webp')" }}>
      <section className="py-28 text-white max-w-[1540px] mx-auto">
        <h1 className="text-3xl text-center font-bold md:text-4xl lg:text-5xl xl:text-[60px]">
          {data.qrCode.creezQrCodeEtLogo.title}
        </h1>
        <section className="flex flex-col items-center gap-20 px-1 md:gap-0 md:flex-row md:justify-center md:items-start mt-28 md:px-2 lg:px-6 xl:px-20 ">
          <p className="text-xl text-center md:text-start md:w-1/2 lg:text-2xl md:border-t-2 md:pt-10 lg:pt-16">
            {data.qrCode.creezQrCodeEtLogo.text}
          </p>
          <figure className="md:w-1/2 md:pl-20">
            <Image
              src={data.qrCode.creezQrCodeEtLogo.imgSrc}
              alt="QR code avec logo"
              width={500}
              height={500}
              quality={80}
              loading="lazy"
              className=""
            />
          </figure>
        </section>
      </section>
    </SlideUpReveal>
  );
}

export default CreezQrCodeEtLogo;
