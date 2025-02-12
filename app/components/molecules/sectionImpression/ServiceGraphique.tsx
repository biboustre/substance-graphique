import React from "react";
import SectionCitation from "../sectionsNative/sectionCitation/SectionCitation";
import dataTextes from "@/app/data/dataTextes";
import Btn from "../../atoms/buttons/Btn";

function ServiceGraphique() {
  return (
    <SectionCitation
      title={dataTextes.impression.serviceGraphique.title}
      text={dataTextes.impression.serviceGraphique.text}
      src={dataTextes.impression.serviceGraphique.src}
      classNameHr="hidden"
      className="xl:w-[1100px] xl:text-2xl"
    >
      <Btn className="text-white border px-4 py-2 rounded-full text-4xl font-bold">
        Contactez-nous
      </Btn>
    </SectionCitation>
  );
}

export default ServiceGraphique;
