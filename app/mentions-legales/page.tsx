"use client";

import React from "react";
import ScrollingText from "../features/ScrollingText";
import datas from "../data/datas";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import TextAnimation from "../features/TextAnimation";

interface SectionMentionProps {
  title: string;
  cat: string;
  text?: string;
  name?: string;
  email?: string;
  siret?: string;
}

function MentionLégale() {
  const SectionMention: React.FC<SectionMentionProps> = ({
    title,
    cat,
    text,
    name,
    email,
    siret,
  }) => {
    return (
      <section className="flex flex-col gap-10">
        <h2 className="text-xl font-bold text-slate-100">{cat}</h2>
        <h1 className="text-xl md:text-3xl lg:text-5xl font-bold text-slate-100">
          {title}
        </h1>
        {text && (
          <p className="sm:text-base md:text-lg lg:text-xl text-zinc-400">
            {text}
          </p>
        )}
        <section>
          {siret && name && email && (
            <p className="md:text-xl text-slate-100">
              {name} <br />
              {email} <br />
              {siret}
            </p>
          )}
        </section>
      </section>
    );
  };

  // Utilisation de Framer Motion pour suivre le défilement
  const { scrollYProgress } = useScroll(); // Suivre le défilement vertical
  const yTransform = useTransform(scrollYProgress, [0, 1], ["-10%", "-100%"]); // Transformation verticale

  return (
    <section className="relative overflow-hidden bg-black/50">
      <section className="h-screen relative">
        <section className="absolute inset-0 flex items-center justify-center">
          {/* <p className=" uppercase font-bigNoodle color-text-defilant text-[17vw] sm:text-[110px] md:text-[130px] lg:text-[170px] 2xl:text-[210px]">
            Mentions légales
          </p> */}
          <TextAnimation
            text="Mentions légales"
            className="uppercase font-bigNoodle text-[17vw] sm:text-[110px] md:text-[130px] lg:text-[170px] 2xl:text-[210px] color-text-defilant"
          />

        </section>
        {/* Image qui suit le scroll vertical */}
        <motion.figure
          className="absolute inset-0 flex items-center justify-center top-[25%]"
          style={{ y: yTransform }} // Appliquer la transformation verticale
        >
          <Image
            src="/images/mentions-legales.webp"
            alt="Mentions légales"
            width={300}
            height={300}
            className="w-[250px] sm:w-[450px] md:h-[550px] 2xl:w-[550px] 2xl:h-[700px]"
            priority
          />
        </motion.figure>
        <section className="absolute inset-0 flex items-center justify-center top-[20%]">
          {/* <p className="text-white uppercase font-bigNoodle text-4xl sm:text-[80px] lg:text-[110px] 2xl:text-[120px]">
            Mentions légales
          </p> */}
          <TextAnimation
            text="Mentions légales"
            className="text-white uppercase font-bigNoodle text-4xl sm:text-[80px] lg:text-[110px] 2xl:text-[120px]"
          />
        </section>
      </section>
      <section className=" text-white px-4 font-ubuntu">
        <section className="py-28 flex flex-col gap-14 md:px-[10%]">
          {datas.mentionsLegales.categories.map((cat, index) => (
            <SectionMention
              key={index}
              title={cat.title}
              cat={cat.cat}
              text={cat.text}
              name={cat.name}
              email={cat.email}
              siret={cat.siret}
            />
          ))}
        </section>

        <ScrollingText text="mentions légales - " />
      </section>
    </section>
  );
}

export default MentionLégale;
