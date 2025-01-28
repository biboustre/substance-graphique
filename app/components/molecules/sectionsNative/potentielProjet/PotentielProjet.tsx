import Image from "next/image";
import React, { useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import useScrollAnimation from "@/app/hooks/useScrollAnimation";
import ImageSection from "../../sectionsNative/sectionBannerNative/NativeSectionImg";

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
            quality={80}
            loading="lazy"
            className="z-0 "
          />
        )}

      </motion.div>
      <motion.section
        initial={{ y: 500 }} // Initialiser la position en bas
        animate={controls} // Animer la section}}
        className="absolute inset-0 flex flex-col-reverse justify-center max-w-[1900px] mx-auto md:flex-row z-10 text-white w-full sm:px-2 md:px-0"
        style={{ willChange: "transform" }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
      >
        {imgSrc && <ImageSection imgSrc={imgSrc} altText="Image" />}
      </motion.section>
    </section>
  );
}

export default PotentielProjet;
