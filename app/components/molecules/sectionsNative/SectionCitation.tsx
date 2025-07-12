// "use client";

// // import React, { useRef } from "react";
// // import { /*motion*/ useAnimation } from "framer-motion";
// // import useScrollAnimation from "@/app/hooks/use-Scroll-Animation";
// // import Image from "next/image";
// import SlideUpReveal from "@/app/features/SlideUpReveal";

// interface SectionCitationProps {
//   title?: string;
//   text: string | string[];
//   src?: string;
//   children?: React.ReactNode;
//   classNameText?: string;
//   classNameTitle?: string;
//   classNameHr?: string;
//   classNameMain?: string;
//   classNameSection?: string;
//   style?: object;
// }

// function SectionCitation({
//   text,
//   src = "",
//   children,
//   title,
//   classNameText,
//   classNameTitle,
//   classNameHr,
//   classNameMain,
//   classNameSection,
//   style,
// }: SectionCitationProps) {
//   // const controls = useAnimation();
//   // const sectionRef = useRef<HTMLDivElement>(null);

//   // useScrollAnimation(sectionRef, controls);

//   return (
//     <section className="relative  parallaxe2" style={style}>
//       <div className="absolute inset-0 bg-black/30 z-10 pointer-events-none" />
//       <SlideUpReveal
//         className={`${classNameMain} z-20 relative  parallaxe2`}
//         src={src}
//         // style={style}
//       >
//         <section
//           className={`${classNameSection} relative   h-auto py-20  px-2 flex flex-col items-center justify-center gap-8 text-center tracking-wider lg:gap-10`}
//         >
//           <hr
//             className={`w-[80%] md:w-[50vw] border-pink-300 border-[2px] ${classNameHr}`}
//           />
//           {title && (
//             <h1 className={`text-white tracking-wide text-5xl text-center md:text-6xl ${classNameTitle}`}>
//               {title}
//             </h1>
//           )}
//           {Array.isArray(text) ? (
//             text.map((line, index) => (
//               <p
//                 key={index}
//                 className={`text-white text-2xl font-montserrat 2xl:4xl   ${classNameText}`}
//               >
//                 {line}
//               </p>
//             ))
//           ) : (
//             <p
//               style={{ lineHeight: "1.2" }}
//               className={`text-white text-2xl 2xl:4xl font-montserrat ${classNameText}`}
//             >
//               {text}
//             </p>
//           )}
//           <hr
//             className={`w-[80%] md:w-[50vw] border-pink-300 border-[2px] ${classNameHr}`}
//           />
//           {children}
//         </section>
//       </SlideUpReveal>
//     </section>
//   );
// }

// export default SectionCitation;

// // a laglo st raphael vers le palais des sports handball petite porte a gauche parking ya une passerelle et batiment sur ma gauche





"use client";

import { motion } from "framer-motion";
import SlideUpReveal from "@/app/features/SlideUpReveal";

interface SectionCitationProps {
  title?: string;
  text: string | string[];
  src?: string;
  children?: React.ReactNode;
  classNameText?: string;
  classNameTitle?: string;
  classNameHr?: string;
  classNameMain?: string;
  classNameSection?: string;
  style?: object;
  srcMobile?: string; // Ajout de la prop srcMobile
}

const anim = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

function SectionCitation({
  text,
  src = "",
  children,
  title,
  classNameText,
  classNameTitle,
  classNameHr,
  classNameMain,
  classNameSection,
  style,
  srcMobile
}: SectionCitationProps) {
  return (
    <section className="relative parallaxe2" style={style}>
      <div className="absolute inset-0 bg-black/30 z-10 pointer-events-none" />
      <SlideUpReveal
        className={`${classNameMain} z-20 relative parallaxe2`}
        src={src}
        srcMobile={srcMobile} 
      >
        <section
          className={`${classNameSection} relative h-auto py-20 px-2 flex flex-col items-center justify-center gap-8 text-center tracking-wider lg:gap-10`}
        >
          <hr
            className={`w-[80%] md:w-[50vw] border-pink-300 border-[2px] ${classNameHr}`}
          />
          {title && (
            <motion.h1
              className={`text-white tracking-wide text-5xl text-center md:text-6xl ${classNameTitle}`}
              variants={anim}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
            >
              {title}
            </motion.h1>
          )}
          {Array.isArray(text)
            ? text.map((line, index) => (
                <motion.p
                  key={index}
                  className={`text-white text-2xl font-montserrat 2xl:4xl ${classNameText}`}
                  variants={anim}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ delay: 0.15 * (index + 1) }}
                >
                  {line}
                </motion.p>
              ))
            : (
                <motion.p
                  style={{ lineHeight: "1.2" }}
                  className={`text-white text-2xl 2xl:4xl font-montserrat ${classNameText}`}
                  variants={anim}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.5 }}
                >
                  {text}
                </motion.p>
              )}
          <hr
            className={`w-[80%] md:w-[50vw] border-pink-300 border-[2px] ${classNameHr}`}
          />
          {children}
        </section>
      </SlideUpReveal>
    </section>
  );
}

export default SectionCitation;