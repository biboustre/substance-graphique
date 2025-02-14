import React from "react";
import SectionCitation from "../sectionsNative/sectionCitation/SectionCitation";
import dataTextes from "@/app/data/dataTextes";

function PersonnalisationComplete() {
  return (
    <>
      <SectionCitation
        src={dataTextes.qrCode.personnalisationComplete.src}
        title={dataTextes.qrCode.personnalisationComplete.title}
        text={dataTextes.qrCode.personnalisationComplete.text}
        className="md:text-4xl max-w-[1000px]"
        classNameMain="py-20"
      />
    </>
  );
}

export default PersonnalisationComplete;
