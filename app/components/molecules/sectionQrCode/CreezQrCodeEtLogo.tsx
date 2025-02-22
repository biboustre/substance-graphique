'use client';

import Image from "next/image";
import React from "react";
import dataTextes from "@/app/data/dataTextes";
import SlideUpReveal from "@/app/features/SlideUpReveal";

function CreezQrCodeEtLogo() {
  return (
    // <section className="relative h-auto text-white">
    //   <Image
    //     src={dataTextes.qrCode.creezQrCodeEtLogo.bgSrc}
    //     alt={dataTextes.qrCode.creezQrCodeEtLogo.alt}
    //     objectFit="cover"
    //     layout="fill"
    //     loading="lazy"
    //     className="-z-10"
    //   />
    //   <section className=" max-w-[1540px] mx-auto">
    //     <section className="py-28">
    //       <h1 className="text-3xl text-center font-bold md:text-4xl lg:text-5xl xl:text-[60px]">
    //         {dataTextes.qrCode.creezQrCodeEtLogo.title}
    //       </h1>
    //       <section className="flex flex-col items-center gap-20 px-1 md:gap-0 md:flex-row md:justify-center md:items-start mt-28 md:px-2 lg:px-6 xl:px-20 ">
    //         <p className="text-xl font-semibold text-center md:text-start md:w-1/2 lg:text-2xl md:border-t-2 md:pt-10 lg:pt-16">
    //           {dataTextes.qrCode.creezQrCodeEtLogo.text}
    //         </p>
    //         <figure className="md:w-1/2 md:pl-20">
    //           <Image
    //             src={dataTextes.qrCode.creezQrCodeEtLogo.imgSrc}
    //             alt="QR code avec logo"
    //             width={500}
    //             height={500}
    //             quality={80}
    //             loading="lazy"
    //             className=""
    //           />
    //         </figure>
    //       </section>
    //     </section>
    //   </section>
    // </section>

    <SlideUpReveal src={dataTextes.qrCode.creezQrCodeEtLogo.bgSrc}>
        <section className="py-28 text-white max-w-[1540px] mx-auto">
          <h1 className="text-3xl text-center font-bold md:text-4xl lg:text-5xl xl:text-[60px]">
            {dataTextes.qrCode.creezQrCodeEtLogo.title}
          </h1>
          <section className="flex flex-col items-center gap-20 px-1 md:gap-0 md:flex-row md:justify-center md:items-start mt-28 md:px-2 lg:px-6 xl:px-20 ">
            <p className="text-xl font-semibold text-center md:text-start md:w-1/2 lg:text-2xl md:border-t-2 md:pt-10 lg:pt-16">
              {dataTextes.qrCode.creezQrCodeEtLogo.text}
            </p>
            <figure className="md:w-1/2 md:pl-20">
              <Image
                src={dataTextes.qrCode.creezQrCodeEtLogo.imgSrc}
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
