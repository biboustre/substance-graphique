'use client';

import Image from "next/image";
import React, { useState } from "react";
import dataTextes from "@/app/data/dataTextes";

function BoostezVosScan() {
  const text = useState<boolean>(false);
  return (
    <section className="relative h-auto overflow-hidden">
      <Image
        src={dataTextes.qrCode.boostezVosScan.bgSrc}
        alt=""
        layout="fill"
        objectFit="cover"
        quality={80}
        loading="lazy"
        className="-z-10"
      />
      <section className="py-28 text-center flex flex-col gap-10 text-white">
        <h1 className="text-4xl font-bold md:text-[70px] tracking-wider pb-20 text-center font-bigNoodle">
          {dataTextes.qrCode.boostezVosScan.title}
        </h1>
        <section className="flex flex-col gap-14 items-center justify-center lg:flex-row">
          {dataTextes.qrCode.boostezVosScan.images.map((img, index) => (
            <figure key={index} className="flex flex-col items-center gap-5">
              <Image
                src={img.src}
                alt={img.alt}
                width={150}
                height={150}
                loading="lazy"
                quality={80}
                className="md:w-[150px] md:h-[150px] xl:w-[200px] xl:h-[200px]"
              />
              {text ? <p className="uppercase font-bigNoodle text-3xl lg:text-2xl tracking-wider xl:w-[180px]">{img.text}</p> : null}
            </figure>
          ))}
        </section>
      </section>
    </section>
  );
}

export default BoostezVosScan;
