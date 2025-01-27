import Image from "next/image";
import React, { useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import TextSection from "./NativeSectionText";
import ImageSection from "./NativeSectionImg";
import useScrollAnimation from "@/app/hooks/useScrollAnimation";

interface SectionBannerNativeProps {
  bgSrc: string;
  imgSrc: string;
  title: string;
  subtitle: string;
  text: string;
  href?: string;
}

const SectionBannerNative: React.FC<SectionBannerNativeProps> = ({
  bgSrc,
  imgSrc,
  title,
  subtitle,
  text,
  href = "",
}) => {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useScrollAnimation(sectionRef, controls);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full xl:h-[80vh] overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={{ willChange: "transform" }}
      >
        <Image
          src={bgSrc}
          alt="Background Image"
          layout="fill"
          objectFit="cover"
          quality={80}
          loading="lazy"
          className="z-0"
        />
      </motion.div>
      <motion.section
        initial={{ y: 100 }} // Initialiser la position en bas
        animate={controls}
        className="absolute inset-0 flex flex-col-reverse justify-center max-w-[1900px] mx-auto md:flex-row z-10 text-white w-full sm:px-2 md:px-0"
        style={{ willChange: "transform" }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }} // Ajoutez une transition pour un défilement fluide
      >
        <TextSection
          title={title}
          subtitle={subtitle}
          text={text}
          href={href}
        />
        <ImageSection imgSrc={imgSrc} altText="Image" />
      </motion.section>
    </section>
  );
};

export default SectionBannerNative;
