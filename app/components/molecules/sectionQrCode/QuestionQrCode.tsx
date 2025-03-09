"use client";

import Accordéon from "@/app/features/Accordéon";
import React from "react";
import data from "@/app/data/datas";
import SlideUpReveal from "@/app/features/SlideUpReveal";
// import Image from "next/image";

function QuestionQrCode() {
  return (
    <section
      className=" h-auto relative text-white parallaxe2"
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
      <SlideUpReveal className="sm:w-[80%] md:w-3/5 mx-auto py-36 xl:py-72">
        {data.qrCode.questionQrCode.accordéons.map((question, index) => (
          <Accordéon
            key={index}
            title={question.title}
            text={question.text}
            content={question.content}
            className=""
          />
        ))}
      </SlideUpReveal>
    </section>
  );
}

export default QuestionQrCode;
