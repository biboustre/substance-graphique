import React from "react";
import SectionCitation from "../sectionsNative/SectionCitation";
import dataTextes from "@/app/data/dataTextes";

function Marketing() {
  return (
    <section className="">
      <SectionCitation
        title={dataTextes.qrCode.marketing.title}
        text={dataTextes.qrCode.marketing.text}
        src={dataTextes.qrCode.marketing.imgSrc}
        classNameHr="bg-white"
        className="lg:text-3xl max-w-[1000px] xl:py-10"
        classNameMain="xl:py-28 md:px-28"
      />
    </section>
  );
}

export default Marketing;
