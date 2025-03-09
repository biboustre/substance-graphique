"use client";

import React from "react";
import TitleMain from "../../atoms/TitleMain";
import data from "@/app/data/datas";
import SubtitleMain from "../../atoms/SubtitleMain";
import SlideUpReveal from "@/app/features/SlideUpReveal";

function ConnectiviteInstantanee() {
  return (
    <section className="h-screen relative 2xl:h-[90vh]">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover -z-10"
      >
        <source
          src={data.qrCode.connectiviteInstantanee.videoSrc}
          type="video/mp4"
        />
      </video>
      <SlideUpReveal className="md:w-3/5 h-full pt-32 md:mx-auto text-white flex flex-col items-center justify-center gap-10 ">
          <TitleMain
            title={data.qrCode.connectiviteInstantanee.title}
            className=""
          />
          <SubtitleMain
            subtitle={data.qrCode.connectiviteInstantanee.subtitle}
            className="md:text-3xl text-center mt-20 xl:text-4xl"
          />
          <p className="text-center mt-10 text-xl xl:text-2xl max-w-[1000px] mx-auto xl:font-semibold">
            {data.qrCode.connectiviteInstantanee.text}
          </p>
      </SlideUpReveal>
    </section>
  );
}

export default ConnectiviteInstantanee;
