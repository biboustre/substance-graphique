"use client";

import React from "react";
import Image from "next/image";
import data from "@/app/data/datas";
import SubtitleMain from "../../atoms/SubtitleMain";
import SlideUpReveal from "@/app/features/SlideUpReveal";
import ScrollingText from "@/app/features/ScrollingText";
import Btn from "../../atoms/buttons/Btn";

function NosEchanges() {
  return (
    <SlideUpReveal
      className="h-auto relative pt-32  parallaxe2"
      style={{ backgroundImage: "url('/images/wave ok.webp')" }}
    >
      <section className=" text-white flex flex-col items-center gap-32 ">
        <section className="md:px-20 text-center md:text-start flex flex-col items-center sm:items-start ">
          <section className="py-10 border-t-2 w-[90%] mx-auto">
            <h2 className="text-2xl font-bold">
              1. La rencontre, l&apos;échange, et l&apos;assimilation du brief.
            </h2>
            <p>
              C&apos;est ici que l&apos;analyse commence, où vos idées prennent
              vie dans notre laboratoire créatif.
            </p>
          </section>
          <section className="py-10 border-t-2 w-[90%] mx-auto">
            <h2 className="text-2xl font-bold">
              2. La réflexion créative et l&apos;élaboration du moodboard{" "}
            </h2>
            <p>
              C&apos;est à cette étape où nous façonnons un univers unique pour
              votre marque. Chaque élément est minutieusement choisi pour créer
              une expérience visuelle captivante.
            </p>
          </section>
          <section className="py-10 border-t-2 w-[90%] mx-auto">
            <h2 className="text-2xl font-bold">
              3. Les propositions et les échanges s&apos;intensifient.
            </h2>
            <p>
              C&apos;est une véritable collaboration humaine et professionnelle,
              où chaque aspect de votre projet est méticuleusement peaufiné pour
              répondre à vos attentes.
            </p>
          </section>
          <section className="py-10 border-t-2 w-[90%] mx-auto">
            <h2 className="text-2xl font-bold">
              4. La validation de notre travail, la livraison du projet.
            </h2>
            <p>
              Notre objectif ultime : votre satisfaction totale. Dans notre
              laboratoire créatif, votre succès est notre plus grande
              récompense.
            </p>
          </section>
        </section>

        <section className="flex flex-col items-center gap-10 pb-20">
          <SubtitleMain
            subtitle="Téléchargez le détail de toutes les étapes de nos échange lors de la
            prise en charge de votre projet"
            className="text-center w-[65%]"
          />

          <Btn
            href="/PDF/Processus.pdf"
            className="px-4 py-3 border-2 cursor-pointer text-center text-white uppercase text-xl font-bold rounded-full w-40 mt-10 2xl:mt-20 hover:bg-white hover:text-black"
          >
            Download
          </Btn>
        </section>
      </section>
      <figure>
        <Image
          src={data.processus.nosEchanges.imgSrc}
          alt="Background Image"
          width={600}
          height={600}
          quality={80}
          loading="lazy"
          className="-z-10 absolute left-1/2 bottom-16 transform -translate-x-1/2"
        />
      </figure>

      <ScrollingText text=" - le laboratoire créatif" className="" />
    </SlideUpReveal>
  );
}

export default NosEchanges;
