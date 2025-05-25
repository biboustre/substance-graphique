"use client";

import React from "react";
import Image from "next/image";
import data from "@/app/data/datas";
import SlideUpReveal from "@/app/features/SlideUpReveal";

function InfosImpression() {
  return (
    <SlideUpReveal
      className="relative h-auto flex items-center justify-center py-20 px-1 md:px-0  parallaxe2"
      style={{backgroundImage: 'url("/images/native/bg-comportement-substance.webp")', filter: "brightness(0.9)",}}
    >
      <section className="flex flex-wrap lg:flex-nowrap lg:flex-row gap-20 sm:gap-40 md:gap-16 lg:gap-5 2xl:gap-20">
        {data.impression.infosImpression.icons.map((icon, index) => (
          <section key={index} className="flex flex-col items-center w-[200px] lg:w-auto mx-auto  lg:gap-10 text-white ">
            <figure
              key={index}
              className="flex flex-col items-center gap-2 text-center xl:h-[150px] 2xl:h-[190px]"
            >
              <Image
                src={icon.src}
                alt="icon"
                width={200}
                height={200}
                quality={80}
                loading="lazy"
                className="w-20 h-20 xl:w-28 xl:h-28 2xl:w-24 2xl:h-24"
              />
              <figcaption className=" ">
                <h2 className="font-bold text-[16px] lg:text-[13px]  xl:text-[18px] 2xl:text-[24px] font-montserrat max-w-[200px]">
                  {icon.title}
                </h2>
              </figcaption>
            </figure>
            <p className="text-center text-[14px] text-zinc-100  md:text-[13px] xl:w-auto 2xl:text-base 2xl:max-w-[220px] 2xl:font-medium font-montserrat max-w-[160px]">
              {icon.text}
            </p>
          </section>
        ))}
      </section>
    </SlideUpReveal>
  );
}

export default InfosImpression;
