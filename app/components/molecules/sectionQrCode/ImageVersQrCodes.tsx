"use client";

import React from "react";
import data from "@/app/data/datas";
import Image from "next/image";
import SlideUpReveal from "@/app/features/SlideUpReveal";

function ImageVersQrCodes() {
  return (
      <SlideUpReveal className="bg-img-qr text-white text-center py-28">
        <h1 className="text-4xl font-bold md:text-5xl">
          {data.qrCode.imageVersQrCodes.title}
        </h1>
        <p className="pt-10 text-xl md:text-2xl">
          {data.qrCode.imageVersQrCodes.text}
        </p>
        <section className="pt-20 flex flex-col items-center gap-10 md:flex-row md:justify-center">
          <figure>
            <Image
              src={data.qrCode.imageVersQrCodes.imgSrc}
              alt={data.qrCode.imageVersQrCodes.alt}
              width={200}
              height={200}
              loading="lazy"
              quality={80}
              className="md:w-[400px] md:h-[400px]"
            />
          </figure>
          <figure className="grid gap-10 md:grid-cols-2">
            {data.qrCode.imageVersQrCodes.images.map((image, index) => (
              <Image
                key={index}
                src={image.src}
                alt={image.alt}
                width={200}
                height={200}
                loading="lazy"
                quality={80}
              />
            ))}
          </figure>
        </section>
      </SlideUpReveal>
  );
}

export default ImageVersQrCodes;
