"use client";

import Image from "next/image";
import React, { useRef } from "react";
import data from "@/app/data/datas";
import TitleMain from "../../atoms/titles/TitleMain";
import { motion, useAnimation } from "framer-motion";
import useScrollAnimation from "@/app/hooks/use-Scroll-Animation";
import Link from "next/link";

interface LiberezPotentielProjetProps {
  bgSrc: string;
}

function LiberezPotentielProjet({ bgSrc }: LiberezPotentielProjetProps) {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useScrollAnimation(sectionRef, controls);

  return (
    <section
      ref={sectionRef}
      className="relative h-auto bg-black parallaxe2"
      style={{ backgroundImage: `url('${bgSrc}')` }}
    >
      {/* <Image
        src={data.qrCode.liberezPotentielProjet.bgSrc}
        alt="LiberezPotentielProjet"
        // width={1920}
        // height={1080}
        fill
        loading="lazy"
        quality={80}
        className="absolute object-cover w-full h-full"
      /> */}
      <motion.section
        ref={sectionRef}
        initial={{ y: 100 }}
        animate={controls}
        style={{ willChange: "transform" }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
        className="flex flex-col items-center justify-center pt-24 pb-20"
      >
        <Link href="/contact">
          <figure>
            <Image
              src={data.qrCode.liberezPotentielProjet.imgSrc}
              alt="LiberezPotentielProjet"
              width={700}
              height={600}
              loading="lazy"
              quality={80}
              className="hover:scale-125 duration-300 ease-in-out cursor-pointer"
            />
          </figure>
        </Link>
        <TitleMain
          title={data.qrCode.liberezPotentielProjet.title}
          className="text-white max-w-[1000px]"
        />
        <p className="text-white text-xl xl:text-2xl">
          {data.qrCode.liberezPotentielProjet.text}
        </p>
      </motion.section>
    </section>
  );
}

export default LiberezPotentielProjet;
