import Accordéon from "@/app/features/accordéon/Accordéon";
import React from "react";
import dataTextes from "@/app/data/dataTextes";
import Image from "next/image";

function QuestionQrCode() {
  return (
    <section className=" h-auto relative text-white ">
      <Image
        src="/images/wave ok.webp"
        alt="Background Image"
        objectFit="cover"
        layout="fill"
        quality={80}
        loading="lazy"
        className=""
      />
      <section className="sm:w-[80%] md:w-3/5 mx-auto py-36 xl:py-72">
        {dataTextes.qrCode.questionQrCode.accordéons.map((question, index) => (
          <Accordéon
            key={index}
            title={question.title}
            text={question.text}
            content={question.content}
            className=""
          />
        ))}
      </section>
    </section>
  );
}

export default QuestionQrCode;
