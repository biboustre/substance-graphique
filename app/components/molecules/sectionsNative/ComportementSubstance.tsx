"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import Image from "next/image";
import useScrollAnimation from "@/app/hooks/use-Scroll-Animation";
import Btn from "@/app/components/atoms/buttons/Btn";
import TitleMain from "@/app/components/atoms/titles/TitleMain";
import SlideUpReveal from "@/app/features/SlideUpReveal";
import { useInView } from "react-intersection-observer";
import SubtitleMain from "../../atoms/SubtitleMain";

const ComportementSubstance: React.FC = () => {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const texts = ["analyse", "think", "create", "result", "finish"];
  const [isMobile, setIsMobile] = useState(false);
  const { ref, inView } = useInView({ triggerOnce: true });

  useScrollAnimation(sectionRef, controls);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", handleResize);

    handleResize();

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  useEffect(() => {
    if (inView) {
      controls.start({ y: 0, opacity: 1 });
    }
  }, [inView, controls]);

  return (
    <section
      className="relative h-auto overflow-hidden parallaxe2"
      ref={sectionRef}
      style={{
        backgroundImage: 'url("/images/native/bg-comportement-substance.webp")',
      }}
    >
      <SlideUpReveal classNameMain="flex flex-col items-center z-10 gap-36 md:gap-0 py-20 2xl:py-32">
        <section className="text-white flex flex-col gap-4">
          <TitleMain title="comportement de la substance" />
          <SubtitleMain className="text-center text-xl font-bold" subtitle="Du concept à la création, nous maîtrisons la formule" />
            
        </section>
        <figure className="flex flex-col items-center h-auto relative">
          {isMobile ? (
            <Image
              src="/images/native/comportement-substance-mobile.webp"
              alt="Background Image Mobile"
              height={500}
              width={400}
              quality={80}
              loading="lazy"
              className="z-0 size-auto"
            />
          ) : (
            <Image
              src="/images/native/img-comportement-substance.webp"
              alt="image"
              height={900}
              width={900}
              quality={80}
              loading="lazy"
              className="z-0 size-auto"
            />
          )}
          <motion.figcaption
            ref={ref}
            initial="hidden" // État initial pour tous les enfants
            animate={inView ? "visible" : "hidden"} // Contrôle l'animation en fonction de la visibilité
            className="absolute bottom-5 md:bottom-14 w-full sm:flex text-white justify-between text-center md:gap-20 mt-4 md:mr-12 text-2xl px-14 uppercase tracking-widest font-bigNoodle"
          >
            {texts.map((text, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, x: -50 }} // État initial : invisible et décalé vers la gauche
                animate={{ opacity: 1, x: 0 }} // État final : visible et à sa position normale
                transition={{ duration: 0.5, delay: index * 0.2 }} // Ajoute un délai pour chaque élément
              >
                {text}
              </motion.p>
            ))}
          </motion.figcaption>
        </figure>
        <Btn
          href="/processus"
          className="text-white border-2 rounded-full py-2 px-5 tracking-wider text-xl font-bold hover:bg-white hover:text-black "
        >
          Le processus
        </Btn>
      </SlideUpReveal>
    </section>
  );
};

export default ComportementSubstance;
