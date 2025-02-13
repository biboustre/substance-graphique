"use client";

import React, { useRef } from "react";
import SubtitleMain from "../../atoms/SubtitleMain";
import TitleMain from "../../atoms/TitleMain";
import dataTextes from "@/app/data/dataTextes";
import Accordéon from "@/app/features/accordéon/Accordéon";
import { motion, useAnimation } from "framer-motion";
import useScrollAnimation from "@/app/hooks/use-Scroll-Animation";
import Image from "next/image";
import Btn from "../../atoms/buttons/Btn";

function TheSolution() {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useScrollAnimation(sectionRef, controls);

  return (
    <section
      ref={sectionRef}
      className="relative h-auto min-h-screen bg-pink-800 bg-gradient-to-r from-black/90 to-transparent text-white py-16 "
    >
      <motion.section
        style={{ willChange: "transform" }}
        initial={{ y: 100 }}
        animate={controls}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
        className="flex flex-col items-center justify-center w-full"
      >
        <Image
          src="/images/imprimerie/fond-sushi.webp"
          alt="Background Image"
          width={900}
          height={1080}
          quality={80}
          loading="lazy"
          className=" object-cover opacity-50 absolute  right-0 top-[400px] w-[600px] sm:top-[230px]"
        />
        <section>
          <SubtitleMain
            subtitle={dataTextes.impression.solution.subtitle}
            className="text-center font-bigNoodle"
          />
          <TitleMain
            title={dataTextes.impression.solution.title}
            className="text-fuchsia-300"
          />
          <p className="text-center py-20 font-bold text-xl">
            {dataTextes.impression.solution.text}
          </p>
        </section>

        <section className="sm:px-10">
          {dataTextes.impression.solution.accordéons.map((accordéon, index) => (
            <Accordéon
              key={index}
              title={accordéon.title}
              content={accordéon.content}
              className="w-[90%] md:w-full mx-auto py-4"
            />
          ))}
        </section>
        <Btn
          href="/contact"
          className=" mt-14 py-3 px-5 rounded-full font-bold font-bigNoodle text-3xl bg-gradient-to-r from-purple-700 via-pink-200 to-purple-700 tracking-wider"
        >
          DEVIS GRATUIT
        </Btn>
      </motion.section>
    </section>
  );
}

export default TheSolution;
