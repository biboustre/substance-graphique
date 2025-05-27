"use client";

import React from "react";
import data from "@/app/data/datas";
import Image from "next/image";
import SlideUpReveal from "@/app/features/SlideUpReveal";

function ImageVersQrCodes() {
  return (
      <SlideUpReveal className="bg-img-qr text-white text-center py-28 font-montserrat">
        <h1 className="text-[25px] font-bold md:text-4xl 2xl:text-[50px]">
          {data.qrCode.imageVersQrCodes.title}
        </h1>
        <p className="pt-10 text-xl px-3 md:px-0 md:text-xl">
          {data.qrCode.imageVersQrCodes.text}
        </p>
        <section className="pt-20 flex flex-col justify-center sm:flex-row  items-center gap-10 md:flex-row md:justify-center">
          <figure>
            <Image
              src={data.qrCode.imageVersQrCodes.imgSrc}
              alt={data.qrCode.imageVersQrCodes.alt}
              width={230}
              height={200}
              loading="lazy"
              quality={80}
              className="sm:h-[260px] sm:w-[260px] lg:w-[400px] lg:h-[400px] hover:scale-110 duration-300 ease-in-out"
            />
          </figure>
          <figure className="grid grid-cols-2 gap-5 sm:gap-10 md:grid-cols-2">
            {data.qrCode.imageVersQrCodes.images.map((image, index) => (
              <Image
                key={index}
                src={image.src}
                alt={image.alt}
                width={200}
                height={200}
                loading="lazy"
                quality={80}
                className="w-[120px] h-[120px] lg:w-[200px] lg:h-[200px] hover:scale-125 duration-300 ease-in-out cursor-pointer"
              />
            ))}
          </figure>
        </section>
      </SlideUpReveal>
  );
}

export default ImageVersQrCodes;
