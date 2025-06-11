"use client";

import Accordéon from "@/app/features/Accordéon";
import React from "react";
import data from "@/app/data/datas";
import SlideUpReveal from "@/app/features/SlideUpReveal";
// import Image from "next/image";

function QuestionQrCode() {
  return (
    <section
      className=" h-auto relative text-white parallaxe2 pl-3 md:pl-0"
      style={{ backgroundImage: "url('/images/wave ok.webp')" }}
    >
      {/* <Image
        src="/images/wave ok.webp"
        alt="Background Image"
        style={{ objectFit: "cover" }}
        fill
        quality={80}
        loading="lazy"
        className=""
      /> */}
      <SlideUpReveal className="sm:w-[90%] lg:w-[70%] max-w-[1500px] mx-auto py-36 2xl:py-72">
        {data.qrCode.questionQrCode.accordéons.map((question, index) => (
          <Accordéon
            key={index}
            title={question.title}
            subtitle={question.subtitle}
            content={question.content}
            classContainerTitle="gap-0 "
            classSubtitle="max-w-[800px]"
            classNameTitle="text-[22px] md:text-3xl 2xl:text-3xl"
            index={index}
            lastIndex={data.qrCode.questionQrCode.accordéons.length - 1}
          />
        ))}
      </SlideUpReveal>
    </section>
  );
}

export default QuestionQrCode;
