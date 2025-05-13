"use client";

import React from "react";
import data from "@/app/data/datas";
import SlideUpReveal from "@/app/features/SlideUpReveal";

function ConnectiviteInstantanee() {
  return (
    <section className="h-auto relative 2xl:h-auto">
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
      <div className="absolute inset-0 bg-black/50 -z-10"></div>
      <SlideUpReveal className="max-w-[] h-auto py-32 px-2 md:px-[10%] md:mx-auto text-white flex flex-col items-center justify-center gap-10 2xl:py-60">
        <h1
          className="text-center text-[35px] font-bigNoodle sm:text-[65px] md:text-6xl lg:text-[80px]"
          style={{ lineHeight: "1.1" }}
        >
          découvrez la puissance de <br /> la connectivité instantanée
        </h1>
        <h2 className="text-center mt-20 font-bold text-2xl sm:text-3xl font-montserrat" style={{ lineHeight: "1.1" }}>
          Bienvenue dans le monde des QR Codes <br /> Dynamiques
          Personnalisables !
        </h2>
        <p className="text-center mt-10 text-lg xl:text-2xl max-w-[820px] mx-auto md:text-xl  font-montserrat">
          {data.qrCode.connectiviteInstantanee.text}
        </p>
      </SlideUpReveal>
    </section>
  );
}

export default ConnectiviteInstantanee;
