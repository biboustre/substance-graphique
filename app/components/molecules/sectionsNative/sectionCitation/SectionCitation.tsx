import React, { useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import useScrollAnimation from "@/app/hooks/useScrollAnimation";
import Image from "next/image";

interface SectionCitationProps {
  text: string;
  src?: string;
}

function SectionCitation({ text, src = "" }: SectionCitationProps) {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useScrollAnimation(sectionRef, controls);

  return (
    <section ref={sectionRef} className="relative h-[80vh] xl:h-[80vh] px-2 bg-black">
      <motion.section
        className="absolute inset-0 w-full h-full"
        style={{ willChange: "transform" }}
      >
        {src && (
          <Image
            src={src}
            alt="Background Image"
            layout="fill"
            objectFit="cover"
            quality={80}
            loading="lazy"
            className="z-10"
          />
        )}
      </motion.section>
      <motion.section
        initial={{ y: 100 }} 
        animate={controls}
        style={{ willChange: "transform" }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
        className="h-[80vh] xl:h-[80vh]  px-2 flex flex-col items-center justify-center gap-8 text-center tracking-wider lg:gap-10"
      >
        <hr className="w-[80%] md:w-[50vw] border-pink-500/50 border-[1.4px]" />
        <p className="text-white text-2xl font-bold sm:text-3xl md:w-[50vw] lg:text-5xl lg:w-[60vw]">
          {text}
        </p>
        <hr className="w-[80%] md:w-[50vw] border-pink-500/50 border-[1.4px]" />
      </motion.section>
    </section>
  );
}

export default SectionCitation;

// a laglo st raphael vers le palais des sports handball petite porte a gauche parking ya une passerelle et batiment sur ma gauche
