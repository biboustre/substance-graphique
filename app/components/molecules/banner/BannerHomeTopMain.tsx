import Image from "next/image";
// import React, { useRef, useEffect } from "react";

interface BannerTopMainProps {
  imgSrc?: string;
  title: string;
  text?: string;
  videoSrc?: string;
  classNameDescription?: string;
  setBannerRef?: (ref: HTMLDivElement | null) => void;
}

const BannerHomeTopMain: React.FC<BannerTopMainProps> = ({
  imgSrc = "",
  title,
  text = "",
  classNameDescription = "",
  videoSrc = "",
}) => {
  

  return (
    <section className="relative h-screen w-full">
      {videoSrc ? (
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      ) : (
        <Image
          src={imgSrc}
          alt="Background Image"
          layout="fill"
          objectFit="cover"
          quality={80}
          className="z-0"
          loading="lazy"
        />
      )}
      <section
        className={`${classNameDescription} absolute inset-0 flex flex-col items-center justify-center z-10 text-white text-center`}
      >
        <h1 className="text-4xl md:text-7xl uppercase font-bigNoodle tracking-wider max-w-[700px]">
          {title}
        </h1>
        {text && (
          <p className="text-xl md:text-5xl mt-4 uppercase font-bigNoodle tracking-wider text-pink-300">
            {text}
          </p>
        )}
      </section>
    </section>
  );
};

export default BannerHomeTopMain;
