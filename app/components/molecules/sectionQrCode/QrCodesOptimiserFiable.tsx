'use client';

import Image from "next/image";
import React from "react";
import dataTextes from "../../../data/dataTextes";
import SlideUpReveal from "@/app/features/SlideUpReveal";

function QrCodesOptimiserFiable() {
  return (
    // <section className="h-auto  py-28 bg-Qr-optimiser-fiable">
    //   <section className="max-w- mx-auto flex flex-col items-center justify-center">
    //     <section className="flex flex-col gap-8">
    //       <h1 className="text-3xl text-center text-white font-bold md:text-5xl">{dataTextes.qrCode.qrCodesOptimiserFiable.title}</h1>
    //       <h2 className="text-center font-bold text-xl text-fuchsia-300 md:text-3xl">{dataTextes.qrCode.qrCodesOptimiserFiable.text}</h2>
    //     </section>
    //     <Image
    //       src="/images/QR/qr personaliser.webp"
    //       alt="QR Codes hautement optimisés et fiables"
    //       width={1000}
    //       height={800}
    //       loading="lazy"
    //       quality={80}
    //       className="pt-14"
    //     />
    //   </section>
    // </section>
    <SlideUpReveal className="bg-Qr-optimiser-fiable h-auto  py-28">
      <section className="max-w- mx-auto flex flex-col items-center justify-center">
        <section className="flex flex-col gap-8">
          <h1 className="text-3xl text-center text-white font-bold md:text-5xl">
            {dataTextes.qrCode.qrCodesOptimiserFiable.title}
          </h1>
          <h2 className="text-center font-bold text-xl text-fuchsia-300 md:text-3xl">
            {dataTextes.qrCode.qrCodesOptimiserFiable.text}
          </h2>
        </section>
        <Image
          src="/images/QR/qr personaliser.webp"
          alt="QR Codes hautement optimisés et fiables"
          width={1000}
          height={800}
          loading="lazy"
          quality={80}
          className="pt-14"
        />
      </section>
    </SlideUpReveal>
  );
}

export default QrCodesOptimiserFiable;
