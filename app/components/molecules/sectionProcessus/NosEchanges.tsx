import React from "react";
import Btn from "../../atoms/buttons/Btn";
import Image from "next/image";
import dataTextes from "@/app/data/dataTextes";
import SubtitleMain from "../../atoms/SubtitleMain";

function NosEchanges() {
  return (
    <section className="h-[1650px] md:h-[1030px] relative bg-black">
      <Image
        src={dataTextes.processus.nosEchanges.bgSrc}
        alt="Background Image"
        style={{ objectFit: "cover" }}
        fill
        quality={80}
        loading="lazy"
        className="z-10 absolute"
      />
      <section className="absolute inset-0 z-10 text-white flex flex-col items-center gap-32">
        <section className="md:px-20">
          <section className="py-10 border-t-2 w-[90%]">
            <h2 className="text-2xl font-bold">
              1. La rencontre, l&apos;échange, et l&apos;assimilation du brief.
            </h2>
            <p>
              C&apos;est ici que l&apos;analyse commence, où vos idées prennent
              vie dans notre laboratoire créatif.
            </p>
          </section>
          <section className="py-10 border-t-2 w-[90%]">
            <h2 className="text-2xl font-bold">
              2. La réflexion créative et l&apos;élaboration du moodboard{" "}
            </h2>
            <p>
              C&apos;est à cette étape où nous façonnons un univers unique pour
              votre marque. Chaque élément est minutieusement choisi pour créer
              une expérience visuelle captivante.
            </p>
          </section>
          <section className="py-10 border-t-2 w-[90%]">
            <h2 className="text-2xl font-bold">
              3. Les propositions et les échanges s&apos;intensifient.
            </h2>
            <p>
              C&apos;est une véritable collaboration humaine et professionnelle,
              où chaque aspect de votre projet est méticuleusement peaufiné pour
              répondre à vos attentes.
            </p>
          </section>
          <section className="py-10 border-t-2 w-[90%]">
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

        <section className="flex flex-col items-center gap-10">
          <SubtitleMain
            subtitle="Téléchargez le détail de toutes les étapes de nos échange lors de la
            prise en charge de votre projet"
            className="text-center w-[65%]"
          />

          <Btn className="text-white border px-4 py-2 rounded-full text-4xl">
            Download
          </Btn>
        </section>
      </section>
      <Image
        src={dataTextes.processus.nosEchanges.imgSrc}
        alt="Background Image"
        width={600}
        height={600}
        // style={{ objectFit: "cover" }}
        // fill
        quality={80}
        loading="lazy"
        className="z-0 absolute left-1/2 bottom-16 transform -translate-x-1/2"
      />
    </section>
  );
}

export default NosEchanges;
