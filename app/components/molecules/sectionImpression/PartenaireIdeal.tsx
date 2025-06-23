'use client";';

import Btn from "../../atoms/buttons/Btn";
import SlideUpReveal from "@/app/features/SlideUpReveal";
import datas from "@/app/data/datas";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

function PartenaireIdeal() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-20% 0px" });

  // Récupérer le texte complet
  const fullText = datas.impression.partenaireIdeal.text;

  // Diviser le texte en deux parties à partir du 2ème point
  const sentences = fullText.split(". "); // Diviser le texte en phrases
  const firstPart = sentences.slice(0, 2).join(". "); // Les deux premières phrases
  const secondPart = sentences.slice(2).join(". "); // Tout le reste du texte

  return (
    <section ref={sectionRef} className="relative parallaxe2">
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 to-transparent z-10 bg-[#62033F]"></div>
      <SlideUpReveal
        className="relative parallaxe2 z-20 h-auto   "
        style={{ backgroundImage: 'url("/images/imprimerie/goutes.webp")' }}
      >
        <section className="flex z-20 flex-col items-center justify-center gap-10 w-full text-center py-28 ">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <h1 className="text-center text-white font-bold text-3xl sm:text-4xl md:text-5xl px-2 md:px-0 ">
              {datas.impression.partenaireIdeal.title}
            </h1>
          </motion.div>
          {/* Premier paragraphe */}
          <p className="px-2 md:px-5 text-white text-semibold sm:text-xl  tracking-wide max-w-[900px] 2xl:max-w-[1100px] 2xl:text-2xl">
            {firstPart}.
          </p>
          {/* Deuxième paragraphe */}
          <p className="px-2 md:px-5 text-white text-semibold sm:text-xl  tracking-wide max-w-[900px] 2xl:max-w-[1100px] 2xl:text-2xl">
            {secondPart}
          </p>
          <Btn
            href="/contact"
            className=" text-white py-3 px-5 rounded-full  font-semibold text-xl border-2 duration-300 hover:scale-110 hover:bg-white hover:text-black"
          >
            Devis gratuit
          </Btn>
        </section>
      </SlideUpReveal>
    </section>
  );
}

export default PartenaireIdeal;
