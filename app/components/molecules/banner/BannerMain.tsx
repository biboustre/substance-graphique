"use client";

import React, { useEffect, useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import useScrollAnimation from "@/app/hooks/use-Scroll-Animation";
import Image from "next/image";
import ImageSection from "../sectionsNative/sectionBannerNative/ImageSection";
import ButtonCircle from "@/app/features/ButtonCircle";

interface BannerMainProps {
  bgSrc?: string;
  alt?: string
  imgSrc?: string;
  title?: string;
  text?: string;
  videoSrc?: string;
  classNameDescription?: string;
  classNameTitle?: string;
  classNameBgSrc?: string;
  setBannerRef?: (ref: HTMLDivElement | null) => void;
}

const BannerMain: React.FC<BannerMainProps> = ({
  bgSrc = "",
  alt = "",
  imgSrc = "",
  title,
  text = "",
  classNameDescription = "",
  classNameTitle = "",
  videoSrc = "",
  classNameBgSrc = "",
  setBannerRef,
}) => {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    controls.start({
      y: 0,
      transition: {
        type: "spring",
        stiffness: 50,
        damping: 20,
      },
    });
  }, [controls]);

  useScrollAnimation(sectionRef, controls);

  useEffect(() => {
    if (setBannerRef) {
      setBannerRef(sectionRef.current);
    }
  }, [setBannerRef]);

  return (
      <section className="relative h-screen w-full bg-gradient-to-t from-black to-transparent">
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
          <figure>
            <Image
              src={bgSrc}
              alt={alt}
              fill
              quality={80}
              className={`z-0  w-full h-[100vh] lg:object-right object-cover ${classNameBgSrc}`}
              priority
            />
          </figure>
        )}
        <figure className="absolute -bottom-72 -right-64 w-[900px] h-[900px] z-0 ">
          {imgSrc && <ImageSection imgSrc={imgSrc} altText="Image" />}
        </figure>
        <motion.section
          initial={{ y: "100%" }}
          animate={controls}
          style={{ willChange: "transform" }}
          className={`${classNameDescription} absolute inset-0 flex flex-col items-center justify-center z-10 text-white text-center`}
        >
          <h1
            className={`text-4xl md:text-7xl uppercase font-bigNoodle tracking-wider max-w-[700px] ${classNameTitle}`}
          >
            {title}
          </h1>
          {text && (
            <p className="text-xl md:text-5xl mt-4 uppercase font-bigNoodle tracking-wider text-pink-300">
              {text}
            </p>
          )}
        </motion.section>
        <div className="absolute bottom-0 left-0 w-full h-80 bg-gradient-to-t from-black to-transparent"></div>
        <ButtonCircle />
      </section>
  );
};

export default BannerMain;
