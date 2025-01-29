import Image from "next/image";
import React, { useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import useScrollAnimation from "@/app/hooks/useScrollAnimation";
import ImageSection from "../sectionBannerNative/ImageSection";

function PotentielProjet() {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgSrc = "/images/illustration paralax 2.webp";
  const bgSrc2 = "/images/illustration paralax3.webp";
  const imgSrc = "/images/illustration paralax 1.5.webp";

  useScrollAnimation(sectionRef, controls);
  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full xl:h-[100vh] overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={{ willChange: "transform" }}
      >
        {bgSrc && (
          <Image
            src={bgSrc}
            alt="Background Image"
            layout="fill"
            objectFit="cover"
            quality={80}
            loading="lazy"
            className="z-10"
          />
        )}
        {bgSrc2 && (
          <Image
            src={bgSrc2}
            alt="Background Image"
            layout="fill"
            objectFit="cover"
            objectPosition="left"
            quality={80}
            loading="lazy"
            className="z-0"
          />
        )}
      </motion.div>
      <motion.section
        initial={{ y: 500 }} // Initialiser la position en bas
        animate={controls} // Animer la section}}
        className="absolute inset-0 flex flex-col justify-center items-center text-white w-full h-screen py-20 md:"
        style={{ willChange: "transform" }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
      >
        <h1 className="uppercase text-white text-5xl text-center font-bold font-bigNoodle">
          &quot;libérez le potentiel de votre projet&quot;
        </h1>
        {imgSrc && (
          <ImageSection
            imgSrc={imgSrc}
            altText="Image"
            width="600px"
            height="600px"
          />
        )}
      </motion.section>
    </section>
  );
}

export default PotentielProjet;

// DEMANDER A 'ISSA DE REDUIRE LA TAILLE DE L'IMAGE BOULE DE PEINTURE
