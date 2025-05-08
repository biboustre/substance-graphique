import React from "react";
import SectionCitation from "../sectionsNative/SectionCitation";
import data from "@/app/data/datas";
import Btn from "../../atoms/buttons/Btn";

function ServiceGraphique() {
  return (
    <SectionCitation
      title={data.impression.serviceGraphique.title}
      text={data.impression.serviceGraphique.text}
      src={data.impression.serviceGraphique.src}
      classNameHr="hidden"
      classNameTitle="lg:text-6xl"
      classNameText="max-w-[1050px] md:text-3xl px-3 "
      classNameMain="2xl:h-[50vh] flex justify-center items-center font-semibold"
      classNameSection="w-[100vw] bg-black/30"
    >
      <section>
        <Btn
          href="/contact"
          className=" p-3 border-2 text-center text-white text-xl duration-300 font-bold rounded-full w-40 mt-10 2xl:mt-20 hover:scale-110 hover:bg-white hover:text-black"
        >
          Contactez-nous
        </Btn>
      </section>
    </SectionCitation>
  );
}

export default ServiceGraphique;
