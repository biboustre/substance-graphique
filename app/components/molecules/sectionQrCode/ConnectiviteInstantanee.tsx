import React from "react";
import TitleMain from "../../atoms/TitleMain";
import dataTextes from "@/app/data/dataTextes";
import SubtitleMain from "../../atoms/SubtitleMain";

function ConnectiviteInstantanee() {
  return (
    <section className="h-screen relative ">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover -z-10"
      >
        <source
          src={dataTextes.qrCode.connectiviteInstantanee.videoSrc}
          type="video/mp4"
        />
      </video>
      <section className="md:w-3/5 h-full pt-32 md:mx-auto text-white flex flex-col items-center justify-center gap-10 ">
        <TitleMain
          title={dataTextes.qrCode.connectiviteInstantanee.title}
          className=""
        />
        <SubtitleMain
          subtitle={dataTextes.qrCode.connectiviteInstantanee.subtitle}
          className="md:text-3xl text-center mt-20 xl:text-4xl"
        />
        <p className="text-center text-xl xl:text-2xl max-w-[1000px] xl:font-semibold">
          {dataTextes.qrCode.connectiviteInstantanee.text}
        </p>
      </section>
    </section>
  );
}

export default ConnectiviteInstantanee;
