import React from "react";
import SectionCitation from "../sectionsNative/SectionCitation";
import data from "@/app/data/datas";
import Link from "next/link";

function ServiceGraphique() {
  return (
    <SectionCitation
    style={{backgroundImage: 'url("/images/imprimerie/banniere-services.webp")'}}
      title={data.impression.serviceGraphique.title}
      text={data.impression.serviceGraphique.text}
      // src={data.impression.serviceGraphique.src}
      classNameHr="hidden"
      classNameText="max-w-[1100px] xl:text-2xl"
      classNameMain="2xl:h-[50vh] flex justify-center items-center"
    >
      <Link href="/contact" className="text-white border-2 px-4 py-2 rounded-full text-4xl font-bold">
        Contactez-nous
      </Link>
    </SectionCitation>
  );
}

export default ServiceGraphique;
