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
      classNameText="max-w-[1100px] xl:text-2xl"
      classNameMain="2xl:h-[50vh] flex justify-center items-center"
    >
      <section>
        <Btn
        href="/contact"
        className="px-4 py-3 border-2 text-center text-white text-xl font-bold rounded-full w-40 mt-10 2xl:mt-20 hover:bg-white hover:text-black"
      >
        Contactez-nous
      </Btn>
      </section>
      
    </SectionCitation>
  );
}

export default ServiceGraphique;
