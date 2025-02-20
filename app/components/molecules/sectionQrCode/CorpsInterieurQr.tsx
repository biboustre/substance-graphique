import Image from "next/image";
import React from "react";
import datas from "@/app/data/dataTextes";

function CorpsInterieurQr() {
  return (
    <section className="relative h-auto xl:h-[60vh]">
      <Image
        src={datas.qrCode.personnalisezQrCodes.bgSrc}
        alt="vague violette"
        layout="fill"
        objectFit="cover"
        quality={80}
        loading="lazy"
        className="-z-10"
      />
      <section className="py-32">
        <h1 className="text-4xl pb-20 font-bold md:text-5xl text-white text-center ">
          {datas.qrCode.personnalisezQrCodes.title}
        </h1>
        <section className="flex flex-col items-center gap-5 justify-center md:flex-row ">
          {datas.qrCode.personnalisezQrCodes.images.map((image, index) => (
            <figure key={index} className="relative">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.size.width}
                height={image.size.height}
                quality={80}
                loading="lazy"
                className="block md:hidden"
              />
              <Image
                src={image.src}
                alt={image.alt}
                width={image.desktopSize.width}
                height={image.desktopSize.height}
                quality={80}
                loading="lazy"
                className="hidden md:block"
              />
            </figure>
          ))}
        </section>
      </section>
    </section>
  );
}

export default CorpsInterieurQr;
