'use client';

import dataTextes from "@/app/data/dataTextes";
import SlideUpReveal from "@/app/features/SlideUpReveal";
import Image from "next/image";
import React from "react";

function QrCodesFormeUnique() {
  return (
    // <section className="relative h-auto">
    //   <Image
    //     src={dataTextes.qrCode.qrCodesFormeUnique.bgSrc}
    //     alt={dataTextes.qrCode.qrCodesFormeUnique.alt}
    //     layout="fill"
    //     objectFit="cover"
    //     quality={80}
    //     loading="lazy"
    //     className="-z-10"
    //   />
    //   <section className="py-28 text-white text-center flex flex-col gap-20">
    //     <h1 className="text-4xl font-bold md:text-5xl">{dataTextes.qrCode.qrCodesFormeUnique.title}</h1>
    //     <figure className="flex flex-col items-center gap-20 md:flex-row md:justify-center lg:gap-36">
    //       {dataTextes.qrCode.qrCodesFormeUnique.images.map((img, index) => (
    //         <Image
    //           key={index}
    //           src={img.src}
    //           alt={img.alt}
    //           width={200}
    //           height={200}
    //           loading="lazy"
    //           quality={80}
    //           className="md:w-[120px] md:h-[120px] lg:w-[160px] lg:h-[160px]"
    //         />
    //       ))}
    //     </figure>
    //   </section>
    // </section>

    <>
      <SlideUpReveal src={dataTextes.qrCode.qrCodesFormeUnique.bgSrc}>         
          <section className="py-28 text-white text-center flex flex-col gap-20">
            <h1 className="text-4xl font-bold md:text-5xl">{dataTextes.qrCode.qrCodesFormeUnique.title}</h1>
            <figure className="flex flex-col items-center gap-20 md:flex-row md:justify-center lg:gap-36">
              {dataTextes.qrCode.qrCodesFormeUnique.images.map((img, index) => (
                <Image
                  key={index}
                  src={img.src}
                  alt={img.alt}
                  width={200}
                  height={200}
                  loading="lazy"
                  quality={80}
                  className="md:w-[120px] md:h-[120px] lg:w-[160px] lg:h-[160px]"
                />
              ))}
            </figure>
          </section>
      </SlideUpReveal>
    </>
  );
}

export default QrCodesFormeUnique;
