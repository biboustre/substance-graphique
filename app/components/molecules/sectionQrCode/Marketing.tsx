import React from "react";
import SectionCitation from "../sectionsNative/SectionCitation";
import data from "@/app/data/datas";

function Marketing() {
  return (
    <section className="relative parallaxe2" style={{ backgroundImage: "url('/images/native/bg-comportement-substance.webp')" }}>
      <SectionCitation
        title={data.qrCode.marketing.title}
        text={data.qrCode.marketing.text}
        // src={data.qrCode.marketing.imgSrc}
        classNameHr="bg-white"
        classNameText="lg:text-2xl max-w-[1000px] xl:py-5 2xl:text-3xl"
        // className="lg:text-2xl max-w-[800px] xl:py-10"
        classNameMain="xl:py- md:px-28 "
        
      />
    </section>
  );
}

export default Marketing;
