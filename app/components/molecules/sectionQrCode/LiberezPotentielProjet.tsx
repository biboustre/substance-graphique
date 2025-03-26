"use client";

import Image from "next/image";
import React, { useRef, useState } from "react";
import data from "@/app/data/datas";
import TitleMain from "../../atoms/titles/TitleMain";
import { motion, useAnimation } from "framer-motion";
import useScrollAnimation from "@/app/hooks/use-Scroll-Animation";
import Link from "next/link";
import ScrollingText from "@/app/features/ScrollingText";

interface LiberezPotentielProjetProps {
  bgSrc: string;
}

function LiberezPotentielProjet({ bgSrc }: LiberezPotentielProjetProps) {
  const [showScrollingText, setShowScrollingText] = useState(false);

  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useScrollAnimation(sectionRef, controls);

  return (
    <section
      ref={sectionRef}
      className="relative h-auto bg-black parallaxe2"
      style={{ backgroundImage: `url('${bgSrc}')` }}
    >
      <motion.section
        ref={sectionRef}
        initial={{ y: 100 }}
        animate={controls}
        style={{ willChange: "transform" }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
        className="flex flex-col items-center justify-center pt-24 pb-20"
      >
        <Link href="/contact">
          <section
            onMouseEnter={() => setShowScrollingText(true)}
            onMouseLeave={() => setShowScrollingText(false)}
            className="relative w-[700px] h-[400px] overflow-hidden hover-image" // Ajout de la classe hover-image
          >
            {/* Image */}
            <figure
              className={`absolute inset-0 w-full h-full transition-all duration-500 ease-in-out transform ${
                showScrollingText ? "opacity-0 scale-90" : "opacity-100 scale-100"
              }`}
            >
              <Image
                src={data.qrCode.liberezPotentielProjet.imgSrc}
                alt="LiberezPotentielProjet"
                width={700}
                height={600}
                loading="lazy"
                quality={80}
                className="w-full h-full object-cover "
              />
            </figure>
            <section
              className={`absolute inset-0 flex items-center justify-center text-xl transition-all duration-500 ease-in-out transform ${
                showScrollingText ? "opacity-100 scale-100" : "opacity-0 scale-90"
              }`}
            >
              <ScrollingText text="- le laboratoire substance graphique" />
            </section>
          </section>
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