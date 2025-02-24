"use client";

import React, { useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import useScrollAnimation from "@/app/hooks/use-Scroll-Animation";
import Image from "next/image";
import dataTextes from "@/app/data/dataTextes";

function InfosImpression() {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useScrollAnimation(sectionRef, controls);

  const icons = dataTextes.impression.infosImpression.icons;
  return (
    <section
      ref={sectionRef}
      className="relative h-auto flex flex-col items-center py-20 px-1 md:px-0 xl:py-32"
    >
      <Image
        src="/images/native/bg-comportement-substance.webp"
        alt="Background Image"
        style={{ objectFit: "cover" }}
        fill
        quality={80}
        loading="lazy"
        className="-z-10 absolute"
      />
      <motion.section
        initial={{ y: 100 }}
        animate={controls}
        style={{ willChange: "transform" }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
        className="flex flex-col gap-20 md:flex-row md:gap-2 xl:gap-10"
      >
        {icons.map((icon, index) => (
          <figure
            key={index}
            className="flex flex-col items-center gap-3 text-center text-white"
          >
            <Image
              src={icon.src}
              alt="icon"
              width={200}
              height={200}
              quality={80}
              loading="lazy"
              className="w-32 h-32 md:w-16 md:h-16"
            />
            <figcaption className="space-y-4">
              <h2 className="font-bold text-[20px] md:text-[14px] lg:text-[20px]">
                {icon.title}
              </h2>
              <p className="md:text-[14px] lg:text-[16px]">{icon.text}</p>
            </figcaption>
          </figure>
        ))}
      </motion.section>
    </section>
  );
}

export default InfosImpression;
