import Image from "next/image";
import React from "react";
import datas from "../../../data/dataTextes";

function SolutionQrCodes() {
  return (
    <section className="relative h-auto text-white">
      <Image
        src={datas.qrCode.solutionCompleteQrCode.bgSrc}
        alt={datas.qrCode.solutionCompleteQrCode.alt}
        objectFit="cover"
        layout="fill"
        quality={80}
        loading="lazy"
        className="-z-10"
      />
      <section className="py-20">
        <section className="flex flex-col items-center justify-center gap-2">
          <hr className="w-1/2 h-1" />
          <h1 className="text-3xl font-bold text-center pt-10 md:text-4xl">
            {datas.qrCode.solutionCompleteQrCode.title}
          </h1>
          <p className="text-center px-2 font-bold text-xl pb-10 md:text-2xl sm:w-[560px]">
            {datas.qrCode.solutionCompleteQrCode.text}
          </p>
          <hr className="w-1/2 h-1" />
        </section>

        <section className="pt-24 flex flex-col items-center justify-center">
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
                />
              </figure>
            ))}
          </section>
        </section>
      </section>
    </section>
  );
}

export default SolutionQrCodes;
