// "use client";

// import React, { useRef } from "react";
// import { motion, useAnimation } from "framer-motion";
// import useScrollAnimation from "@/app/hooks/useScrollAnimation";
// import Image from "next/image";
// import dataTextes from "@/app/data/dataTextes";

// // interface AperçuPropositionProps {
// //   src: string;
// //   alt: string;
// // }

// const AperçuProposition = () => {
//   const controls = useAnimation();
//   const sectionRef = useRef<HTMLDivElement>(null);

//   useScrollAnimation(sectionRef, controls);

//   return (
//     <motion.section
//       //   ref={sectionRef}
//       initial={{ y: 100 }}
//       animate={controls}
//       style={{ willChange: "transform" }}
//       transition={{ type: "spring", stiffness: 50, damping: 20 }}
//       className="h-screen relative bg-pink-800 bg-gradient-to-r from-black/90 to-transparent text-white py-16"
//     >
//       <Image
//         src="/images/imprimerie/bg-aperçu-proposition.webp"
//         alt=""
//         //   objectFit="cover"
//         //   layout="fill"
//         width={1920}
//         height={1080}
//         className="w-full h-full  -left-20  absolute"
//         quality={80}
//         loading="lazy"
//       />
//       <p>IUGRGLUIESFGH</p>
//     </motion.section>
//   );
// };

// export default AperçuProposition;

"use client";

import React, { useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import useScrollAnimation from "@/app/hooks/useScrollAnimation";
import Image from "next/image";

function SectionCitation() {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useScrollAnimation(sectionRef, controls);

  return (
    <section
      ref={sectionRef}
      className={`relative h-screen px-2 bg-pink-800 bg-gradient-to-r from-black/90 to-transparent text-white py-16`}
    >
      <Image
        src="/images/imprimerie/bg-aperçu-proposition.webp"
        alt="Background Image"
        width={1920}
        height={1080}
        quality={80}
        loading="lazy"
        className="z-10 absolute w-full h-[700px]"
        // style={{ transform: "translateX(-20%)" }}
      />
      <motion.section
        initial={{ y: 100 }}
        animate={controls}
        style={{ willChange: "transform" }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
      ></motion.section>
    </section>
  );
}

export default SectionCitation;

// a laglo st raphael vers le palais des sports handball petite porte a gauche parking ya une passerelle et batiment sur ma gauche
