"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const TEXTS = [
  "Premier texte ici",
  "Deuxième phrase test",
  "Troisième mot clé",
];

export default function HorizontalParallaxDemo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const section2Ref = useRef<HTMLDivElement>(null);

  // Suivi du scroll horizontal du container
  const { scrollXProgress } = useScroll({
    container: containerRef,
    target: section2Ref,
    axis: "x",
    offset: ["start end", "center center"], // 0 = section entre, 1 = section centrée
  });

  // Parallaxe pour chaque texte, avec décalage progressif
  // Plus la valeur de "delay" est grande, plus le texte commence tard
  const delays = [0, 0.15, 0.3]; // Décalage en progression du scroll
  //   const slideDistance = 400; // Distance de glisse (px)

  const xTransforms = [
    useTransform(scrollXProgress, [0, 1], ["100%", "0%"]),
    useTransform(scrollXProgress, [delays[1], 1], ["100%", "0%"]),
    useTransform(scrollXProgress, [delays[2], 1], ["100%", "0%"]),
  ];

  return (
    <div
      ref={containerRef}
      className="w-screen h-screen flex  overflow-y-hidden hide-scrollbar snap-x snap-mandatory scroll-smooth"
      style={{ scrollBehavior: "smooth" }}
    >
      {/* Section 1 */}
      <section className="w-screen h-screen flex items-center justify-center bg-gray-900 text-white text-4xl font-bold snap-start flex-shrink-0">
        Section 1
      </section>

      {/* Section 2 - Parallaxe */}
      <section
        ref={section2Ref}
        className="relative w-[160vw] h-screen flex items-center justify-center bg-purple-900 snap-start flex-shrink-0"
      >
        <div className="flex flex-col items-end justify-center text-center h-[60vh] w-full mx-auto gap-10">
          {TEXTS.map((text, i) => (
            <motion.h3
              key={i}
              style={{
                x: xTransforms[i],
                position: "relative",
              }}
              className="text-white text-9xl md:text-8xl text-center font-bold w-full"
            >
              {text}
            </motion.h3>
          ))}
        </div>
      </section>

      {/* Section 3 */}
      <section className="w-screen h-screen flex items-center justify-center bg-gray-800 text-white text-4xl font-bold snap-start flex-shrink-0">
        Section 3
      </section>
    </div>
  );
}
