import Accordéon from "@/app/features/accordéon/Accordéon";
import React from "react";
import dataTextes from "@/app/data/dataTextes";
import Image from "next/image";

function QuestionQrCode() {
  return (
    <section className=" h-screen relative text-white bg- ">
      <Image
        src="/images/vague-violette.webp"
        alt="Background Image"
        objectFit="cover"
        layout="fill"
        quality={80}
        loading="lazy"
        className=""
      />
      <section className=" ">
        {dataTextes.qrCode.questionQrCode.accordéons.map((question, index) => (
          <Accordéon
            key={index}
            title={question.title}
            text={question.text}
            content={question.content}
            className=" "
          />
        ))}
      </section>
    </section>
  );
}

export default QuestionQrCode;
