import React, { useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import Image from "next/image";
import useScrollAnimation from "@/app/hooks/useScrollAnimation";

const ComportementSubstance: React.FC = () => {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useScrollAnimation(sectionRef, controls);

  return (
    <section
      className=" relative h-[1500px] md:h-[80vh] overflow-hidden"
      ref={sectionRef}
    >
      <motion.div className="size-full" style={{ willChange: "transform" }}>
        <Image
          src="/images/native/bg-comportement-substance.webp"
          alt="Background Image Desktop"
          layout="fill"
          objectFit="cover"
          quality={80}
          loading="lazy"
          className=""
        />
      </motion.div>
      <motion.section
        initial={{ y: 100 }} // Initialiser la position en bas
        animate={controls}
        style={{ willChange: "transform" }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
        className="absolute inset-0 w-full h-full flex flex-col items-center z-10 gap-28"
      >
        <section className="text-white flex flex-col gap-4 pt-20">
          <h1 className="text-5xl text-center md:text-7xl uppercase font-bigNoodle">
            comportement de la substance
          </h1>
          <h2 className="text-center text-xl font-bold">
            Du concept à la création, nous maîtrisons la formule
          </h2>
        </section>
        <figure className="flex flex-col items-center h-auto">
          {/* Image pour mobile */}
          <Image
            src="/images/native/comportement-substance-mobile.webp"
            alt="Background Image Mobile"
            height={500}
            width={500}
            quality={80}
            loading="lazy"
            className="block lg:hidden z-0"
          />
          <Image
            src="/images/native/img-comportement-substance.webp"
            alt="image"
            height={500}
            width={500}
            quality={80}
            loading="lazy"
            className="hidden lg:block z-0"
          />
          <figcaption className="hidden md:flex text-white text-center gap-4 mt-4">
            <p className="text-[1em] md:text-[1.25em] lg:text-[1.5em] xl:text-[2em]">
              analyse
            </p>
            <p className="text-[1em] md:text-[1.25em] lg:text-[1.5em] xl:text-[2em]">
              think
            </p>
            <p className="text-[1em] md:text-[1.25em] lg:text-[1.5em] xl:text-[2em]">
              create
            </p>
            <p className="text-[1em] md:text-[1.25em] lg:text-[1.5em] xl:text-[2em]">
              result
            </p>
            <p className="text-[1em] md:text-[1.25em] lg:text-[1.5em] xl:text-[2em]">
              finish
            </p>
          </figcaption>
        </figure>
      </motion.section>
    </section>
  );
};

export default ComportementSubstance;
