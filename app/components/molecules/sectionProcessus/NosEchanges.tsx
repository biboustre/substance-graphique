// "use client";

// import React from "react";
// import Image from "next/image";
// import data from "@/app/data/datas";
// import SubtitleMain from "../../atoms/SubtitleMain";
// import SlideUpReveal from "@/app/features/SlideUpReveal";
// import ScrollingText from "@/app/features/ScrollingText";
// import Btn from "../../atoms/buttons/Btn";
// import {motion} from "framer-motion";

// export function SubtitleNosEchanges({ text }: { text: string }) {
//   return (
//     <h2 className="text-2xl md:text-3xl 2xl:text-4xl font-bold">
//       {text}
//     </h2>
//   );
// }

// function NosEchanges() {
//   // Tableau des données pour les étapes
//   const echanges = [
//     {
//       title: "1. La rencontre, l'échange, et l'assimilation du brief.",
//       description:
//         "C'est ici que l'analyse commence, où vos idées prennent vie dans notre laboratoire créatif.",
//     },
//     {
//       title: "2. La réflexion créative et l'élaboration du moodboard",
//       description:
//         "C'est à cette étape où nous façonnons un univers unique pour votre marque. \nChaque élément est minutieusement choisi pour créer une expérience visuelle captivante.",
//     },
//     {
//       title: "3. Les propositions et les échanges s'intensifient.",
//       description:
//         "C'est une véritable collaboration humaine et professionnelle, où chaque aspect de votre projet est \nméticuleusement peaufiné pour répondre à vos attentes.",
//     },
//     {
//       title: "4. La validation de notre travail, la livraison du projet.",
//       description:
//         "Notre objectif ultime : votre satisfaction totale. \nDans notre laboratoire créatif, votre succès est notre plus grande récompense.",
//     },
//   ];

//   return (
//     <SlideUpReveal
//       className="h-auto relative pt-32  parallaxe2"
//       style={{ backgroundImage: "url('/images/wave ok.webp')" }}
//     >
//       <section className="text-white flex flex-col items-center gap-32">
//         {/* Mapping sur les étapes */}
//         <section className="md:px-20  flex flex-col items-center sm:items-start">
//           {echanges.map((step, index) => (
//             <section
//               key={index}
//               className={`relative sep-step w-[90%] md:w-full mx-auto

//     `}
//             >
//               <section className="py-10">
//                 <SubtitleNosEchanges text={step.title} />
//                 <p className="md:text-lg font-montserrat text-zinc-300">
//                   {step.description.split("\n").map((line, i) => (
//                     <React.Fragment key={i}>
//                       {line}
//                       <br />
//                     </React.Fragment>
//                   ))}
//                 </p>
//               </section>
//               <style jsx>{`
//                 .sep-step::before,
//                 .sep-step::after {
//                   content: "";
//                   position: absolute;
//                   left: 0%;
//                   width: 90%;
//                   height: 1px;
//                   background: #e879f9;
//                 }
//                 .sep-step::before {
//                   top: 0;
//                 }
//                 .sep-step::after {
//                   bottom: 0;
//                 }
//                 .sep-step-no-top::before {
//                   display: none;
//                 }
//                 .sep-step-no-bottom::after {
//                   display: none;
//                 }
//               `}</style>
//             </section>
//           ))}
//         </section>

//         {/* Section de téléchargement */}
//         <section className="relative flex flex-col items-center gap-10 pb-20 px-1">
//           <SubtitleMain
//             subtitle="Téléchargez le détail de toutes les étapes de nos échange lors de la prise en charge de votre projet"
//             className="text-center font-semibold text-lg sm:text-xl md:text-3xl md:px-2 xl:text-4xl font-montserrat max-w-[1150px]"
//           />

//           <Btn
//             href="/PDF/Processus.pdf"
//             className="px-4 pb-3 p-2 border-2 cursor-pointer text-center text-white  text-xl font-bold rounded-full w-40 mt-10 2xl:mt-20 hover:bg-white hover:text-black"
//           >
//             Download
//           </Btn>
//       {/* Image de fond */}
//       <figure>
//         <Image
//           src={data.processus.nosEchanges.imgSrc}
//           alt="Background Image"
//           width={600}
//           height={600}
//           quality={80}
//           loading="lazy"
//           className="-z-10 absolute left-1/2 bottom-[230px] w-[300px] sm:bottom-[200px] md:w-[600px]  md:bottom-24 transform -translate-x-1/2"
//         />
//       </figure>
//         </section>
//       </section>

//       <ScrollingText text=" - le laboratoire créatif substance graphique" />
//       <ScrollingText direction="right" text=" - le laboratoire créatif substance graphique" />
//     </SlideUpReveal>
//   );
// }

// export default NosEchanges;


'use client';

import React from "react";
import Image from "next/image";
import data from "@/app/data/datas";
import SubtitleMain from "../../atoms/SubtitleMain";
import ScrollingText from "@/app/features/ScrollingText";
import Btn from "../../atoms/buttons/Btn";
import { motion } from "framer-motion";

export function SubtitleNosEchanges({ text }: { text: string }) {
  return (
    <h2 className="text-2xl md:text-3xl 2xl:text-4xl font-montserrat font-bold">{text}</h2>
  );
}

function NosEchanges() {
  const echanges = [
    {
      title: "1. La rencontre, l'échange, et l'assimilation du brief.",
      description:
        "C'est ici que l'analyse commence, où vos idées prennent vie dans notre laboratoire créatif.",
    },
    {
      title: "2. La réflexion créative et l'élaboration du moodboard",
      description:
        "C'est à cette étape où nous façonnons un univers unique pour votre marque. \nChaque élément est minutieusement choisi pour créer une expérience visuelle captivante.",
    },
    {
      title: "3. Les propositions et les échanges s'intensifient.",
      description:
        "C'est une véritable collaboration humaine et professionnelle, où chaque aspect de votre projet est \nméticuleusement peaufiné pour répondre à vos attentes.",
    },
    {
      title: "4. La validation de notre travail, la livraison du projet.",
      description:
        "Notre objectif ultime : votre satisfaction totale. \nDans notre laboratoire créatif, votre succès est notre plus grande récompense.",
    },
  ];

  return (
    <section
      className="h-auto relative pt-32 parallaxe2"
      style={{ backgroundImage: "url('/images/wave-ok.webp')" }}
    >
      <section className="text-white flex flex-col items-center gap-32 max-w-[1200px] mx-auto">
        {/* Mapping sur les étapes */}
        <section className="md:px-20 flex flex-col items-center sm:items-start w-full">
          {echanges.map((step, index) => (
            <motion.section
              key={index}
              className={`
                w-[90%] md:w-full mx-auto
                border-t-2 border-[#e879f9]
                ${index === echanges.length - 1 ? "border-b-2" : ""}
                border-[#e879f9]
                `}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: index * 0.10 }}
            >
              <section className="py-10">
                <SubtitleNosEchanges text={step.title} />
                <p className="md:text-lg font-montserrat text-zinc-300 2xl:text-xl">
                  {step.description.split("\n").map((line, i) => (
                    <React.Fragment key={i}>
                      {line}
                      <br />
                    </React.Fragment>
                  ))}
                </p>
              </section>
            </motion.section>
          ))}
        </section>

        {/* Section de téléchargement animée */}
        <motion.section
          className="relative flex flex-col items-center gap-10 pb-20 px-1"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: echanges.length * 0.10 + 0.2 }}
        >
          <SubtitleMain
            subtitle="Téléchargez le détail de toutes les étapes de nos échange lors de la prise en charge de votre projet"
            className="text-center font-bold text-lg sm:text-xl md:text-3xl md:px-2 xl:text-4xl font-montserrat max-w-[1150px] z-10"
          />

          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: echanges.length * 0.10 + 0.35 }}
          >
            <Btn
              href="/PDF/Processus.pdf"
              className="px-4 pb-2 p-2 border-2 absolute right-1/2 transform translate-x-1/2 z-20 cursor-pointer text-center text-white font-montserrat text-xl font-bold rounded-full w-40 mt-10 2xl:mt-20 hover:bg-white hover:text-black"
            >
              Download
            </Btn>
          </motion.div>
          {/* Image de fond */}
          <figure>
            <Image
              src={data.processus.nosEchanges.imgSrc}
              alt="Background Image"
              width={600}
              height={600}
              quality={80}
              loading="lazy"
              className="z-0 absolute left-1/2 bottom-[130px] w-[300px] sm:bottom-[120px] md:w-[600px]  md:bottom-10 transform -translate-x-1/2"
            />
          </figure>
        </motion.section>
      </section>

      <ScrollingText text=" - le laboratoire créatif substance graphique" />
      <ScrollingText
        direction="right"
        text=" - le laboratoire créatif substance graphique"
      />
    </section>
  );
}

export default NosEchanges;