import Image from "next/image";
import React from "react";
import dataTextes from "@/app/data/dataTextes";
import TitleMain from "../../atoms/TitleMain";

function LiberezPotentiel() {
  return (
    <section className="relative h-[700px] bg-black">
      <Image
        src={dataTextes.processus.liberezPotentiel.bgSrc}
        alt="Liberez votre potentiel"
        width={1920}
        height={1080}
        quality={80}
        loading="lazy"
        className="absolute"
      />
      <section className="absolute inset-0 z-10 flex flex-col items-center justify-center text-white">
        <Image
            src={dataTextes.processus.liberezPotentiel.imgSrc}
            alt="Liberez votre potentiel"
            width={400}
            height={400}
            quality={80}
            loading="lazy"
            />
        <TitleMain
          title={dataTextes.processus.liberezPotentiel.title}
          className="text-white w-2/3"
        />
        <p className="text-xl">{dataTextes.processus.liberezPotentiel.text}</p>
      </section>
    </section>
  );
}

export default LiberezPotentiel;
