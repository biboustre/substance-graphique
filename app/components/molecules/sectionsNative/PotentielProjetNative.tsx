"use client";

import Image from "next/image";
import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import AnimatedLink from "../AnimatedLink";

interface PotentielProjetNativeProps {
  text: string;
  href?: string;
  textLien?: string;
  classTitle?: string;
}

function PotentielProjetNative({
  text,
  classTitle,
}: PotentielProjetNativeProps) {
  const sectionRef = useRef<HTMLDivElement>(null); 
  const [translateY, setTranslateY] = useState(0); 
  const [bouleY, setBouleY] = useState(0);
  const bouleStart = 1000; 

  const bgSrc2 = "/images/background-immeuble.webp"; 
  const bgSrc = "/images/illustration-paralax3.webp"; 
  const imgSrc = "/images/New-images-&-mobile/boule-substance.webp"; 

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        // Progression de la section dans le viewport 
        const progress = 1 - Math.min(Math.max(rect.top / windowHeight, 0), 1);

        // Détection de la largeur d'écran pour appliquer le bon facteur
        const is2xlOrAbove = window.innerWidth >= 1736; 
        const factor = is2xlOrAbove ? 10 : 30;
        setTranslateY((1 - progress) * factor);

        if (progress > 0.1) {
          const bouleProgress = (progress - 0.1) / 0.9;
          setBouleY(bouleStart - bouleProgress * bouleStart); 
        } else {
          setBouleY(bouleStart);
        }
      }
    };

    window.addEventListener("scroll", handleScroll); 
    window.addEventListener("resize", handleScroll); // Pour réagir au resize
    handleScroll(); 
    return () => {
      window.removeEventListener("scroll", handleScroll); 
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef} 
      className="relative h-[80vh] sm:h-screen w-full overflow-hidden"
    >
      {/* Image de fond */}
      <figure
        style={{ transform: "translateY(10%)", willChange: "transform" }} 
        className="absolute inset-0 w-full h-full"
      >
        {bgSrc && (
          <Image
            src={bgSrc}
            alt="Background Image"
            fill
            quality={100}
            loading="lazy"
            className="object-cover absolute inset-0 -z-10 object-[26%] xl:object-[0%]   scale-125 "
          />
        )}
      </figure>

      {/* Bannière avec les immeubles en premier plan */}
      {bgSrc2 && (
        <figure
          style={{
            transform: `translateY(${translateY}%)`, 
            willChange: "transform", 
          }}
          className="absolute inset-0 w-full h-full z-20 "
        >
          <Image
            src={bgSrc2}
            alt="Foreground Image"
            fill
            quality={100}
            loading="lazy"
            className=" object-cover scale-125 "
          />
        </figure>
      )}

      {/* Texte et bouton */}
      <section className="flex flex-col items-center justify-center gap-10 text-white h-full absolute inset-0 z-20 font-bigNoodle pb-36">
        <motion.h1
          className={`uppercase text-white text-5xl xl:text-[70px]  text-center ${classTitle}`}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.05 }}
        >
          {text}
        </motion.h1>
        <motion.section
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.18 }}
        >
          <AnimatedLink
            href="contact"
            className="text-3xl tracking-widest  px-7 py-2 text-white border-2 rounded-full hover:bg-white hover:text-black transition duration-300"
          >
            CONTACT
          </AnimatedLink>
        </motion.section>
        {/* Image de la boule de peinture */}
        <figure
          style={{
            position: "relative",
            top: bouleY, 
            willChange: "top, opacity",
            zIndex: 30,
            width: "100%",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Image
            style={{
              transform: `translateY(-100%%)`, 
              willChange: "transform", 
            }}
            src={imgSrc}
            alt="Image"
            quality={100}
            loading="lazy"
            width={1000}
            height={1000}
            className="h-[250px] absolute -bottom-[400px] sm:-bottom-[500px] md:-bottom-[550px] lg:-bottom-[570px] w-[350px] md:h-[400px] md:w-[580px] object-cover"
          />
        </figure>
      </section>
    </section>
  );
}

export default PotentielProjetNative;
