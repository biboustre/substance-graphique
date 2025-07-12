import React from "react";
import SectionCitation from "../sectionsNative/SectionCitation";
import data from "@/app/data/datas";
import Btn from "../../atoms/buttons/Btn";
import Image from "next/image";

function ServiceGraphique() {
  return (
    <section className="relative w-full">
      <figure className="absolute inset-0 -z-10 size-full">
        <Image
          src={data.impression.serviceGraphique.src}
          alt="Service Graphique"
          fill
          quality={80}
          loading="lazy"
          className="hidden object-cover md:block"
        />
        <Image
          src={data.impression.serviceGraphique.srcMobile}
          alt="Service Graphique"
          fill
          quality={80}
          loading="lazy"
          className="object-cover md:hidden"
        />
      </figure>
      <SectionCitation
        title={data.impression.serviceGraphique.title}
        text={data.impression.serviceGraphique.text}
        // src={data.impression.serviceGraphique.src}

        classNameHr="hidden"
        classNameTitle="lg:text-6xl font-bigNoodle"
        classNameText="max-w-[1050px] text-xl md:text-xl px-3 font-semibold"
        classNameMain="2xl:h-[50vh] flex justify-center items-center"
        classNameSection="w-[100vw] "
      >
        <Btn
          href="/contact"
          className=" text-white py-3 px-5 rounded-full font-semibold   text-xl border-2 duration-300 hover:scale-110 hover:bg-white hover:text-black"
        >
          Contactez-nous
        </Btn>
      </SectionCitation>
    </section>
  );
}

export default ServiceGraphique;
