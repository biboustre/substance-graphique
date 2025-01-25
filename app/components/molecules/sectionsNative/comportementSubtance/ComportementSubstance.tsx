"use client";

import Image from "next/image";
import React, { useEffect, useRef } from "react";
import { motion, useAnimation } from "framer-motion";

function ComportementSubstance() {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const offset = window.scrollY - rect.top;
        const maxOffset = rect.height - 50; // Limite de déplacement à 20px avant la fin de la section
        const y = Math.min(offset * 0, maxOffset * 0); // Limite le déplacement
        controls.start({ y: -y }); // Défilement vers le haut
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          window.addEventListener("scroll", handleScroll);
          controls.start({ y: 0 }); // Réinitialiser la position à 0 lorsqu'elle est visible
        } else {
          window.removeEventListener("scroll", handleScroll);
          controls.start({ y: 100 }); // Initialiser la position en bas lorsqu'elle n'est pas visible
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
      window.removeEventListener("scroll", handleScroll);
    };
  }, [controls]);

  return (
    <section
      className="h-screen relative xl:h-[80vh] overflow-hidden"
      ref={sectionRef}
    >
      <motion.div className="w-full h-full" style={{ willChange: "transform" }}>
        <Image
          src="/images/native/bg-comportement-substance.webp"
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
        style={{ willChange: "transform" }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
        className="absolute inset-0 w-full h-full flex flex-col items-center z-10 gap-20"
      >
        <section className="text-white flex flex-col gap-4 pt-20">
          <h1 className="text-5xl text-center md:text-7xl uppercase font-bigNoodle">
            comportement de la substance
          </h1>
          <h2 className="text-center text-xl font-bold">
            Du concept à la création, nous maîtrisons la formule
          </h2>
        </section>
        <figure>
          <Image
            src="/images/native/img-comportement-substance.webp"
            alt="image"
            height={500}
            width={500}
            quality={80}
            loading="lazy"
            className=""
          />
          <figcaption className="text-white text-center flex gap-4">
            <p>analyse</p>
            <p>think</p>
            <p>create</p>
            <p>result</p>
            <p>finish</p>
          </figcaption>
        </figure>
      </motion.section>
    </section>
  );
}

export default ComportementSubstance;
