"use client";

import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import ButtonCircle from "@/app/features/ButtonCircle";
import TextAnimation from "@/app/features/TextAnimation";
import { usePathname } from "next/navigation";

interface BannerMainProps {
  bgSrc?: string;
  bgSrcMobile?: string;
  alt?: string;
  imgSrc?: string;
  title?: string;
  text?: string;
  videoSrc?: string;
  classNameDescription?: string;
  classNameTitle?: string;
  classNameBgSrc?: string;
  textDefilant?: string;
  children?: React.ReactNode;
  classNameContainer?: string;
  setBannerRef?: (ref: HTMLDivElement | null) => void;
}

const BannerMain: React.FC<BannerMainProps> = ({
  bgSrc = "",
  bgSrcMobile = "",
  alt = "",
  // imgSrc = "",
  title,
  text = "",
  classNameDescription = "",
  videoSrc = "",
  classNameBgSrc = "",
  textDefilant = "",
  setBannerRef,
  children,
  classNameContainer = "",
}) => {
  const pathname = usePathname();
  const isNative = pathname === "/"; // Vérification si le chemin est "/native"
  const sectionRef = useRef<HTMLDivElement>(null);

  // Utilisation de Framer Motion pour suivre le défilement
  const { scrollYProgress } = useScroll({
    target: sectionRef, // Suivre le défilement de cette section
    offset: ["start end", "end start"], // Début et fin de l'animation
  });

  // Transformer la progression du défilement en mouvement horizontal
  const xTransform = useTransform(scrollYProgress, [0, 1], ["100%", "-100%"]);

  useEffect(() => {
    if (setBannerRef) {
      setBannerRef(sectionRef.current);
    }
  }, [setBannerRef]);

  return (
    <section
      ref={sectionRef}
      className={`relative  md:h-screen z-20 w-full bg-gradient-to-t from-black to-transparent ${isNative ? "h-screen" : "h-[40vh] sm:h-[50vh]"}  ${classNameContainer}`}
    >
      {/* Image ou vidéo de fond */}
      {videoSrc ? (
        <video
          autoPlay
          loop
          muted
          playsInline
          className="size-full object-cover"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      ) : (
        <figure>
          {/* Image de fond desktop */}
          {bgSrc && (
            <Image
              src={bgSrc}
              alt={alt}
              fill
              quality={100}
              className={`hidden sm:block z-0 w-full h-[100vh] lg:object-right ${classNameBgSrc}`}
              priority
            />
          )}
          {/* Image de fond mobile */}
          {bgSrcMobile && (
            <Image
              src={bgSrcMobile}
              alt={alt}
              fill
              quality={100}
              className={`sm:hidden z-0 w-full h-[100vh] lg:object-right ${classNameBgSrc}`}
              priority
            />
          )}
        </figure>
      )}

      {/* Texte défilant en arrière-plan */}
      <motion.p
        className="absolute top-[25%] left-64 w-full text-center z-0 text-[200px] color-text-defilant  font-bigNoodle tracking-wide uppercase text-white opacity-10 whitespace-nowrap sm:text-[250px]"
        style={{ x: xTransform }} // L'animation suit le défilement
      >
        {textDefilant}
      </motion.p>

      {/* Titre principal */}
      <motion.section
        className={`${classNameDescription} absolute inset-0 z-10 flex flex-col justify-center ${
          isNative ? "items-center" : "md:items-start md:ml-[5%]"
        } text-center sm:text-left px-4`}
      >
        {title && (
          <TextAnimation
            text={title}
            className={`text-slate-200 break-words whitespace-normal ${
              !isNative
                ? "text-[70px] 2xl:text-9xl sm:text-9xl "
                : "text-5xl max-w-[400px] sm:text-7xl sm:max-w-[600px] lg:max-w-[900px] lg:text-[100px]  tracking-"
            }`}
          />
        )}
        {text && (
          // <p className="text-5xl 2xl:text-6xl mt-4 uppercase font-bigNoodle tracking-wider text-pink-300">
          //   {text}
          // </p>
          <TextAnimation
            text={text}
            className="text-3xl sm:text-5xl lg:text-[50px] mt-4 uppercase font-bigNoodle tracking-wider subtitle-banner"
          />
        )}
      </motion.section>

      {/* Gradient en bas */}
      <div className="absolute bottom-0 left-0 w-full h-80 bg-gradient-to-t from-black to-transparent"></div>

      <ButtonCircle />
      {children}
    </section>
  );
};

export default BannerMain;
