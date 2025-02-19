import Image from "next/image";
import React from "react";
import dataTextes from "@/app/data/dataTextes";

function BoostezVosScan() {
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
      <section className="py-28 text-center flex flex-col gap-36 text-white">
        <h1 className="text-4xl font-bold md:text-5xl text-center">
          {dataTextes.qrCode.boostezVosScan.title}
        </h1>
        <section className="flex flex-col gap-14 items-center justify-center md:flex-row">
          {dataTextes.qrCode.boostezVosScan.images.map((img, index) => (
            <figure
              key={index}
              className=""
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={150}
                height={150}
                loading="lazy"
                quality={80}
                className="md:w-[150px] md:h-[150px] xl:w-[250px] xl:h-[250px]"
              />
              {/* <p className="text-xl md:text-2xl">{img.text}</p> */}
            </figure>
          ))}
        </section>
      </section>
    </section>
  );
}

export default BoostezVosScan;
