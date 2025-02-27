"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import useScrollAnimation from "@/app/hooks/use-Scroll-Animation";
import Image from "next/image";
import ImageSection from "../sectionsNative/sectionBannerNative/ImageSection";

interface BannerMainProps {
  bgSrc?: string;
  imgSrc?: string;
  title: string;
  text?: string;
  videoSrc?: string;
  classNameDescription?: string;
  classNameTitle?: string;
  classNameBgSrc?: string;
  setBannerRef?: (ref: HTMLDivElement | null) => void;
}

const BannerMain: React.FC<BannerMainProps> = ({
  bgSrc = "",
  imgSrc = "",
  title,
  text = "",
  classNameDescription = "",
  classNameTitle = "",
  videoSrc = "",
  classNameBgSrc = "",
}) => {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollButtonRef = useRef<HTMLButtonElement>(null);
  const [isButtonHidden, setIsButtonHidden] = useState(false);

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
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsButtonHidden(true);
      } else {
        setIsButtonHidden(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleScrollButtonClick = () => {
    if (scrollButtonRef.current) {
      window.scrollTo({
        top:
          scrollButtonRef.current.offsetTop +
          scrollButtonRef.current.clientHeight,
        behavior: "smooth",
      });
      setIsButtonHidden(true);
    }
  };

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
              alt="Background Image"
              fill
              quality={80}
              className={`z-0  w-full h-[100vh]  object-right object-cover ${classNameBgSrc}`}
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
        <button
          ref={scrollButtonRef}
          className={`absolute left-0 bottom-5 w-40 h-40 bg-white rounded-full cursor-pointer transition-transform duration-1000 ease-in-out opacity-100 ${
            isButtonHidden ? "transform -translate-x-full opacity-0" : ""
          }`}
          onClick={handleScrollButtonClick}
        ></button>
      </section>
  );
};

export default BannerMain;
