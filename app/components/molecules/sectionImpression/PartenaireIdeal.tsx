import React from "react";
import SectionCitation from "../sectionsNative/SectionCitation";
import dataTextes from "../../../data/datas";
import Btn from "../../atoms/buttons/Btn";

function PartenaireIdeal() {
  const text = dataTextes.impression.partenaireIdeal.text;

  return (
   
      <SectionCitation
    style={{backgroundImage: 'url("/images/imprimerie/goutes.webp")'}}
      title={dataTextes.impression.partenaireIdeal.title}
      // src={dataTextes.impression.partenaireIdeal.src}
      text={text}
      classNameMain="bg-pink-800 bg-gradient-to-r from-black/90 to-transparent parallaxe2"
      classNameText=" md:px-5 lg:text-3xl max-w-[1500px]"
      classNameHr="hidden"
    >
      <Btn
        href="/contact"
        className=" mt-14 py-3 px-5 rounded-full font-bold font-bigNoodle text-3xl bg-gradient-to-r from-purple-700 via-pink-200 to-purple-700 tracking-wider"
      >
        DEVIS GRATUIT
      </Btn>
    </SectionCitation>
  );
}

export default PartenaireIdeal;
