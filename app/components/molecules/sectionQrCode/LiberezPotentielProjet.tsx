import Image from "next/image";
import React from "react";
import dataTextes from "@/app/data/dataTextes";
import ScrollingText from "@/app/features/ScrollingText";
import TitleMain from "../../atoms/TitleMain";

function LiberezPotentielProjet() {
  return (
    <section className="relative h-auto bg-black">
      <Image
        src={dataTextes.qrCode.liberezPotentielProjet.bgSrc}
        alt="LiberezPotentielProjet"
        // objectFit="contain"
        // layout="fill"
        width={1920}
        height={1080}
        loading="lazy"
        quality={80}
        className="absolute object-contain w-full h-full"
      />

      <section>
        <ScrollingText text="text ici deroulant" className="" />
        <section className="flex flex-col items-center justify-center">
          <Image
            src={dataTextes.qrCode.liberezPotentielProjet.imgSrc}
            alt="LiberezPotentielProjet"
            width={700}
            height={600}
            loading="lazy"
            quality={80}
            className=""
          />
          <TitleMain title={dataTextes.qrCode.liberezPotentielProjet.title} className="text-white max-w-[1000px]" />
          <p className="text-white text-xl xl:text-2xl">{dataTextes.qrCode.liberezPotentielProjet.text}</p>
        </section>
      </section>
    </section>
  );
}

export default LiberezPotentielProjet;
