"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import TextSectionsNative from "./sectionBannerNative/TextSectionsNative";
import ImageSectionNative from "./sectionBannerNative/ImageSectionNative";

interface CardsPortfolioEchantillionProps {
  bgSrcDesktop: string;
  bgSrcMobile: string;
  imgSrc: string;
  alt?: string;
  title: string;
  text?: string;
  className?: string; // Ajout de la prop className pour la personnalisation
  subtitle?: string;
  href?: string;
  classNameContainerText?: string; // Ajout de la prop pour le style du conteneur de texte
  classNameImg?: string; // Ajout de la prop pour le style de l'image
  classNameContainerFigure?: string; // Ajout de la prop pour le style du conteneur de la figure
  classNameFigure?: string; // Ajout de la prop pour le style de la figure
  classNameContainertxtImg?: string; // Ajout de la prop pour le style du conteneur texte/image
}

function BannerNative({
  alt = "",
  className = "", // Valeur par défaut pour className
  bgSrcDesktop,
  bgSrcMobile,
  imgSrc,
  title,
  subtitle = "",
  text = "",
  href = "",
  classNameContainerText = "", // Valeur par défaut pour classNameContainerText
  classNameImg = "", // Valeur par défaut pour classNameImg
  classNameContainerFigure = "", // Valeur par défaut pour classNameContainerFigure
  classNameFigure = "", // Valeur par défaut pour classNameFigure
  classNameContainertxtImg = "", // Valeur par défaut pour classNameContainertxtImg
}: CardsPortfolioEchantillionProps) {
  // Ref pour la carte
  const cardRef = useRef<HTMLDivElement>(null);
  const [bgSrc, setBgSrc] = useState(bgSrcDesktop); // valeur par défaut

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 750) {
        setBgSrc(bgSrcMobile);
      } else {
        setBgSrc(bgSrcDesktop);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [bgSrcDesktop, bgSrcMobile]);

  // Parallax sur l'image
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  // L'image bouge plus vite que la carte (parallax)
  // Ajuste les valeurs pour l'intensité de l'effet
  const imageY = useTransform(scrollYProgress, [0, 1], ["-90px", "90px"]);

  return (
    <motion.section
      ref={cardRef}
      className={`relative group inline-block cursor-pointer w-full h-auto md:h-[90vh] 2xl:max-w-[1000px] text-white ${className}`}
      initial={{ opacity: 1, y: -50 }}
      whileInView={{ opacity: 1, y: 0 }}
      //   whileHover={{ scale: 0.95 }}
      viewport={{ once: true, amount: 0 }}
      transition={{
        opacity: { duration: 2, delay: 0.5 },
        scale: { duration: 0.4 },
      }}
    >
      <section className="absolute size-full inline-block  overflow-hidden">
        <motion.section
          initial={{ scale: 1 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.5 }}
          className=" size-full "
        >
          {/* Parallax sur l'image */}
          <motion.figure
            style={{ y: imageY }}
            className=" w-[130%] h-[130%] left-[-15%] top-[-15%]"
          >
            <Image
              src={bgSrc}
              alt={alt}
              fill
              quality={100}
              loading="lazy"
              className="object-cover  "
            />
          </motion.figure>
        </motion.section>
      </section>
      {/* Figcaption avec position alternée */}
      <section
        className={`${classNameContainertxtImg}  relative flex flex-col lg:flex-row justify-center items-center max-w-[1700px] mx-auto md:flex-row text-white sm:px-2 md:pl-10 xl:pl-0 pt-20 md:pt-10 lg:pt-20`}
      >
        {/* <section className="h-auto lg:w-1/2">
          
        </section> */}
        <TextSectionsNative
          title={title}
          subtitle={subtitle}
          text={text}
          href={href}
          classNameContainerText={classNameContainerText}
        />
        {/* <section className="lg:w-1/2 flex items-center justify-center">
          <figure className="">
            <Image
              src={imgSrc}
              alt={alt}
              quality={100}
              width={200}
              height={200}
              loading="lazy"
              className=""
            />
          </figure>
        </section> */}
        {imgSrc && (
          <ImageSectionNative
            imgSrc={imgSrc}
            altText="Image"
            classNameImg={classNameImg}
            classNameContainerFigure={classNameContainerFigure}
            classNameFigure={classNameFigure}
          />
        )}
      </section>
    </motion.section>
  );
}

export default BannerNative;
