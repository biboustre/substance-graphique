
"use client";

import Image from "next/image";
import React, {  } from "react";
import datas from "../../../data/datas";

function SolutionQrCodes() {




  return (
    <section
      style={{ backgroundImage: "url('/images/QR/back offres.webp')" }}
      className="py-20 text-white parallaxe2 h-auto relative"
    >
      <section
        className="flex flex-col items-center justify-center gap-2 px-3 md:px-0"
      >
        <hr className="w-1/2 h-1" />
        <h1 className="text-3xl font-bold text-center pt-10 md:text-4xl font-montserrat 2xl:text-[50px]">
          {datas.qrCode.solutionCompleteQrCode.title}
        </h1>
        <p className="text-center px-2 font-bold text-xl font-montserrat pt-5 pb-10 md:text-2xl sm:pt-0 sm:w-[630px]">
          {datas.qrCode.solutionCompleteQrCode.text}
        </p>
        <hr className="w-1/2 h-1" />
      </section>

      <section
        className="pt-24 flex flex-col items-center justify-center"
      >
        <h2 className="text-[70px] font-bigNoodle font-semibold">
          {datas.qrCode.solutionCompleteQrCode.subtitle}
        </h2>
        <section className="flex flex-col items-center justify-center md:flex-row">
          {datas.qrCode.solutionCompleteQrCode.images.map((img, index) => (
            <figure key={index}>
              <Image
                src={img.src}
                alt={img.alt}
                width={img.size.width}
                height={img.size.height}
                quality={80}
                loading="lazy"
                className="hover:scale-125 duration-300 ease-in-out"
              />
            </figure>
          ))}
        </section>
      </section>
    </section>
  );
}

export default SolutionQrCodes;