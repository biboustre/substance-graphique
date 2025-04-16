import React from "react";
import SectionCitation from "../sectionsNative/SectionCitation";
import data from "@/app/data/datas";

function PersonnalisationComplete() {
  return (
    <>
      <SectionCitation
      style={{ backgroundImage: "url('/images/QR/bg personalisation.webp')" }}
        // src={data.qrCode.personnalisationComplete.src}
        title={data.qrCode.personnalisationComplete.title}
        text={data.qrCode.personnalisationComplete.text}
        classNameText="sm:text-2xl md:text-3xl 2xl:text-5xl max-w-[1000px]"
        classNameMain="py-20"
      />
    </>
  );
}

export default PersonnalisationComplete;
