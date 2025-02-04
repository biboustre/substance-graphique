"use client";

import React, { useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import useScrollAnimation from "@/app/hooks/useScrollAnimation";
import Image from "next/image";
import TitleMain from "../../atoms/TitleMain";

function SectionCitation() {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useScrollAnimation(sectionRef, controls);

  return (
    <section
      ref={sectionRef}
      className={`relative min-h-screen px-2 bg-pink-800 bg-gradient-to-r from-black/90 to-transparent text-white pb-40`}
    >
      <Image
        src="/images/imprimerie/bg-aperçu-proposition.webp"
        alt="Background Image"
        width={1920}
        height={1080}
        quality={80}
        loading="lazy"
        className="z-0 absolute w-full h-[700px]"
        // style={{ transform: "translateX(-20%)" }}
      />
      <motion.section
        initial={{ y: 100 }}
        animate={controls}
        style={{ willChange: "transform" }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
        className="flex flex-col gap-20"
      >
        <TitleMain title="un aperçu de ce que nous pouvons vous proposer" />
        <section className="grid grid-cols-1 gap-4 md:gap-20 md:grid-cols-2 md:px-10">
          <figure className="relative group">
            <Image
              src="/images/imprimerie/impress-flyer.webp"
              alt="Image"
              width={400}
              height={1080}
              quality={80}
              loading="lazy"
              className="rounded-xl"
            />
            <figcaption className="absolute inset-0 flex flex-col items-center justify-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50 rounded-xl">
              <TitleMain
                className="text-2xl font-bold text-white"
                title="test titre"
              />
              <p className="text-lg text-white">
                Texte au survol de l&apos;image
              </p>
            </figcaption>
          </figure>
          <figure className="relative group">
            <Image
              src="/images/imprimerie/impress-affiche.webp"
              alt="Image"
              width={700}
              height={1080}
              quality={80}
              loading="lazy"
              className="rounded-xl"
            />
            <figcaption className="absolute inset-0 flex flex-col items-center justify-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50 rounded-xl">
              <TitleMain
                className="text-2xl font-bold text-white"
                title="test titre"
              />
              <p className="text-lg text-white">
                Texte au survol de l&apos;image
              </p>
            </figcaption>
          </figure>
          <figure className="relative group">
            <Image
              src="/images/imprimerie/impress-stickers.webp"
              alt="Image"
              width={700}
              height={1080}
              quality={80}
              loading="lazy"
              className="rounded-xl"
            />
            <figcaption className="absolute inset-0 flex flex-col items-center justify-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50 rounded-xl">
              <TitleMain
                className="text-2xl font-bold text-white"
                title="test titre"
              />
              <p className="text-lg text-white">
                Texte au survol de l&apos;image
              </p>
            </figcaption>
          </figure>
          <figure className="md:mt-56 md:ml-14 relative group">
            <Image
              src="/images/imprimerie/brochure.webp"
              alt="Image"
              width={400}
              height={1080}
              quality={80}
              loading="lazy"
              className="rounded-xl"
            />
            <figcaption className="absolute inset-0 flex flex-col items-center justify-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50 rounded-xl">
              <TitleMain
                className="text-2xl font-bold text-white"
                title="test titre"
              />
              <p className="text-lg text-white">
                Texte au survol de l&apos;image
              </p>
            </figcaption>
          </figure>
          <figure className="md:mt-16 relative group">
            <Image
              src="/images/imprimerie/adhesifs.webp"
              alt="Image"
              width={400}
              height={1080}
              quality={80}
              loading="lazy"
              className="rounded-xl"
            />
            <figcaption className="absolute inset-0 flex flex-col items-center justify-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50 rounded-xl">
              <TitleMain
                className="text-2xl font-bold text-white"
                title="test titre"
              />
              <p className="text-lg text-white">
                Texte au survol de l&apos;image
              </p>
            </figcaption>
          </figure>
          <figure className="relative group">
            <Image
              src="/images/imprimerie/impress-packaging.webp"
              alt="Image"
              width={700}
              height={1080}
              quality={80}
              loading="lazy"
              className="rounded-xl"
            />
            <figcaption className="absolute inset-0 flex flex-col items-center justify-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50 rounded-xl">
              <TitleMain
                className="text-2xl font-bold text-white"
                title="test titre"
              />
              <p className="text-lg text-white">
                Texte au survol de l&apos;image
              </p>
            </figcaption>
          </figure>
          <figure className="relative overflow-hidden group md:col-span-2 md:flex md:justify-center">
            <Image
              src="/images/imprimerie/impress-materiel.webp"
              alt="Image"
              width={700}
              height={1080}
              quality={80}
              loading="lazy"
              className="rounded-xl"
            />
            <figcaption className="absolute inset-0 flex flex-col items-center justify-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50 rounded-xl">
              <TitleMain
                className="text-2xl font-bold text-white"
                title="test titre"
              />
              <p className="text-lg text-white">
                Texte au survol de l&apos;image
              </p>
            </figcaption>
          </figure>
        </section>
        <TitleMain title="vous guider et s'assurer que le produit final correspond exactement à vos attentes" />
      </motion.section>
    </section>
  );
}

export default SectionCitation;

// a laglo st raphael vers le palais des sports handball petite porte a gauche parking ya une passerelle et batiment sur ma gauche

