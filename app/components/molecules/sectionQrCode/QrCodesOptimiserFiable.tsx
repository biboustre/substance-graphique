"use client";

import Image from "next/image";
import React from "react";
import datas from "../../../data/datas";
import SlideUpReveal from "@/app/features/SlideUpReveal";

function QrCodesOptimiserFiable() {
  return (
    <SlideUpReveal
      className=" h-auto py-28 parallaxe2"
      style={{ backgroundImage: "url('/images/wave ok.webp')" }}
    >
      <section className="max-w- mx-auto flex flex-col items-center justify-center font-montserrat">
        <section className="flex flex-col gap-8">
          <h1 className="text-[25px] text-center text-white font-bold px-1 md:text-4xl 2xl:text-[50px]">
            {datas.qrCode.qrCodesOptimiserFiable.title}
          </h1>
          <h2 className="text-center font-bold text-xl text-fuchsia-300 md:text-2xl">
            {datas.qrCode.qrCodesOptimiserFiable.text}
          </h2>
        </section>
        <figure className="">
          <Image
            src={datas.qrCode.qrCodesOptimiserFiable.src}
            alt="QR Codes hautement optimisés et fiables"
            width={1050}
            height={900}
            loading="lazy"
            quality={80}
          />
        </figure>
      </section>
    </SlideUpReveal>
  );
}

export default QrCodesOptimiserFiable;
