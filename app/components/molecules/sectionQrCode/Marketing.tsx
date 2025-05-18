import React from "react";
import data from "@/app/data/datas";

function Marketing() {
  return (
    <section
      className="relative parallaxe2"
      style={{
        backgroundImage: "url('/images/native/bg-comportement-substance.webp')",
      }}
    >
      {/* <SectionCitation
        title={data.qrCode.marketing.title}
        text={data.qrCode.marketing.text}
        // src={data.qrCode.marketing.imgSrc}
        classNameHr="bg-white"
        classNameText="md:text-3xl max-w-[1000px] xl:py-5 2xl:text-3xl font-bold"
        // className="lg:text-2xl max-w-[800px] xl:py-10"
        classNameMain="xl:py- md:px-28 "
        classNameTitle="font-montserrat font-bold lowercase tracking-normal text-2xl md:text-4xl"
        classNameSection=""
        
      /> */}
      <section className="h-auto py-28 px-2 flex flex-col items-center justify-center gap-8 lg:gap-10 text-white text-center">
        <hr className={`w-[80%] md:w-[50vw] border-pink-400 border-[2px] 2xl:w-[35%]`} />
        <section className="space-y-2 text-center">
          <h1 className="font-montserrat font-bold text-2xl sm:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl">
            {data.qrCode.marketing.title}
          </h1>
          <p className="font-montserrat font-semibold text-xl max-w-[500px] sm:max-w-[550px] mx-auto sm:text-2xl lg:text-2xl xl:text-4xl lg:max-w-[650px] xl:max-w-[865px] 2xl:text-5xl 2xl:max-w-[1100px]">
            {data.qrCode.marketing.text}
          </p>
        </section>

        <hr className={`w-[80%] md:w-[50vw] border-pink-400 border-[2px] 2xl:w-[35%]`} />
      </section>
    </section>
  );
}

export default Marketing;
