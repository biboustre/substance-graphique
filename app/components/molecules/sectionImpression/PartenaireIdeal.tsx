// 'use client";';

// import Btn from "../../atoms/buttons/Btn";
// import datas from "@/app/data/datas";
// import { useRef } from "react";
// import { motion, useInView } from "framer-motion";

// function PartenaireIdeal() {
//   const sectionRef = useRef<HTMLDivElement>(null);
//   const isInView = useInView(sectionRef, { once: true, margin: "-20% 0px" });

//   // Récupérer le texte complet
//   const fullText = datas.impression.partenaireIdeal.text;

//   // Diviser le texte en deux parties à partir du 2ème point
//   const sentences = fullText.split(". "); // Diviser le texte en phrases
//   const firstPart = sentences.slice(0, 2).join(". "); // Les deux premières phrases
//   const secondPart = sentences.slice(2).join(". "); // Tout le reste du texte

  

//   return (
//     <section ref={sectionRef} className="relative parallaxe2">
//       <div className="absolute inset-0 bg-gradient-to-r from-black/90 to-transparent z-10 bg-[#62033F]"></div>
//       <section
//         className="relative parallaxe2 z-20 h-auto   "
//         style={{ backgroundImage: 'url("/images/imprimerie/goutes.webp")' }}
//       >
//         <section className="flex z-20 flex-col items-center justify-center gap-10 w-full text-center py-28 ">
//           <motion.div
//             initial={{ opacity: 0, y: 60 }}
//             animate={isInView ? { opacity: 1, y: 0 } : {}}
//             transition={{ duration: 0.7, ease: "easeOut" }}
//           >
//             <h1 className="text-center text-white font-bold text-3xl sm:text-4xl md:text-5xl px-2 md:px-0 ">
//               {datas.impression.partenaireIdeal.title}
//             </h1>
//           </motion.div>
//           {/* Premier paragraphe */}
//           <p className="px-2 md:px-5 text-white text-semibold sm:text-xl  tracking-wide max-w-[900px] 2xl:max-w-[1100px] 2xl:text-2xl">
//             {firstPart}.
//           </p>
//           {/* Deuxième paragraphe */}
//           <p className="px-2 md:px-5 text-white text-semibold sm:text-xl  tracking-wide max-w-[900px] 2xl:max-w-[1100px] 2xl:text-2xl">
//             {secondPart}
//           </p>
//           <Btn
//             href="/contact"
//             className=" text-white py-3 px-5 rounded-full  font-semibold text-xl border-2 duration-300 hover:scale-110 hover:bg-white hover:text-black"
//           >
//             Devis gratuit
//           </Btn>
//         </section>
//       </section>
//     </section>
//   );
// }

// export default PartenaireIdeal;




"use client";

import datas from "@/app/data/datas";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import AnimatedLink from "../AnimatedLink";

function PartenaireIdeal() {
  // Refs pour chaque bloc
  const titleRef = useRef(null);
  const p1Ref = useRef(null);
  const p2Ref = useRef(null);
  const btnRef = useRef(null);

  const isTitleInView = useInView(titleRef, { once: true, margin: "-20% 0px" });
  const isP1InView = useInView(p1Ref, { once: true, margin: "-20% 0px" });
  const isP2InView = useInView(p2Ref, { once: true, margin: "-20% 0px" });
  const isBtnInView = useInView(btnRef, { once: true, margin: "-20% 0px" });

  // Texte
  const fullText = datas.impression.partenaireIdeal.text;
  const sentences = fullText.split(". ");
  const firstPart = sentences.slice(0, 2).join(". ");
  const secondPart = sentences.slice(2).join(". ");

  // Animation
  const anim = { hidden: { opacity: 0, y: 60 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } } };

  return (
    <section className="relative parallaxe2">
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 to-transparent z-10 bg-[#62033F]"></div>
      <section
        className="relative parallaxe2 z-20 h-auto"
        style={{ backgroundImage: 'url("/images/imprimerie/goutes.webp")' }}
      >
        <div className="flex z-20 flex-col items-center justify-center font-montserrat gap-10 w-full text-center py-28">
          <motion.div
            ref={titleRef}
            variants={anim}
            initial="hidden"
            animate={isTitleInView ? "visible" : "hidden"}
          >
            <h1 className="text-center text-white font-bold text-3xl sm:text-4xl md:text-5xl px-2 md:px-0 ">
              {datas.impression.partenaireIdeal.title}
            </h1>
          </motion.div>
          <motion.p
            ref={p1Ref}
            variants={anim}
            initial="hidden"
            animate={isP1InView ? "visible" : "hidden"}
            className="px-2 md:px-5 text-white  sm:text-xl  tracking-wide max-w-[900px] 2xl:max-w-[1100px] 2xl:text-2xl"
          >
            {firstPart}.
          </motion.p>
          <motion.p
            ref={p2Ref}
            variants={anim}
            initial="hidden"
            animate={isP2InView ? "visible" : "hidden"}
            className="px-2 md:px-5 text-white  sm:text-xl  tracking-wide max-w-[900px] 2xl:max-w-[1100px] 2xl:text-2xl"
          >
            {secondPart}
          </motion.p>
          <motion.div
            ref={btnRef}
            variants={anim}
            initial="hidden"
            animate={isBtnInView ? "visible" : "hidden"}
          >
            <AnimatedLink
              href="/contact"
              className=" text-white py-3 px-5 rounded-full font-montserrat font-bold text-xl border-2 duration-300 hover:scale-110 hover:bg-white hover:text-black"
            >
              Devis gratuit
            </AnimatedLink>
          </motion.div>
        </div>
      </section>
    </section>
  );
}

export default PartenaireIdeal;