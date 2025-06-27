// "use client";

// import React, { useEffect, useRef, useState } from "react";
// import datas from "../../../data/datas";
// import Image from "next/image";
// import CardsSkills from "./CardsSkills";
// import { motion, useTransform, useMotionValue, useScroll } from "framer-motion";
// import Footer from "@/app/layout/footer/Footer";
// import { LiberezPotentielProjet } from "../sectionQrCode";

// const TEXTS = [
//   "Premier texte ici",
//   "Deuxième phrase test",
//   "Troisième mot clé",
// ];

// const Skillz = () => {
//   const sectionRef = useRef<HTMLDivElement>(null);
//   const scrollContainerRef = useRef<HTMLDivElement>(null);
//   const [scrollPosition, setScrollPosition] = useState(0); // État pour suivre la position de défilement horizontal
//   const [scrollWidth, setScrollWidth] = useState(1); // Largeur totale du conteneur scrollable
//   const scrollPositionTextDefilant = useMotionValue(0); // État pour suivre la position de défilement horizontal

//   // 1. MotionValue pour le scroll horizontal
//   const scrollX = useMotionValue(0);

//   // 2. Met à jour scrollX à chaque scroll horizontal du container
//   useEffect(() => {
//     const handleScroll = () => {
//       if (scrollContainerRef.current) {
//         scrollX.set(scrollContainerRef.current.scrollLeft);
//       }
//     };
//     const node = scrollContainerRef.current;
//     if (node) node.addEventListener("scroll", handleScroll);
//     return () => {
//       if (node) node.removeEventListener("scroll", handleScroll);
//     };
//   }, [scrollX]);

//   useEffect(() => {
//     const handleWheel = (event: WheelEvent) => {
//       if (scrollContainerRef.current) {
//         scrollContainerRef.current.scrollLeft += event.deltaY;
//       }
//     };

//     const handleScroll = () => {
//       if (scrollContainerRef.current) {
//         const scrollLeft = scrollContainerRef.current.scrollLeft;
//         setScrollPosition(scrollLeft); // Met à jour la position de défilement horizontal
//         scrollPositionTextDefilant.set(scrollLeft);
//       }
//     };

//     const scrollContainer = scrollContainerRef.current;
//     if (scrollContainer) {
//       scrollContainer.addEventListener("wheel", handleWheel);
//       scrollContainer.addEventListener("scroll", handleScroll);
//     }

//     return () => {
//       if (scrollContainer) {
//         scrollContainer.removeEventListener("wheel", handleWheel);
//         scrollContainer.removeEventListener("scroll", handleScroll);
//       }
//     };
//   }, [scrollPositionTextDefilant]); // Ajout de scrollPositionTextDefilant comme dépendance

//   useEffect(() => {
//     const updateScrollWidth = () => {
//       if (scrollContainerRef.current) {
//         setScrollWidth(
//           scrollContainerRef.current.scrollWidth -
//             scrollContainerRef.current.clientWidth
//         );
//       }
//     };

//     const scrollContainer = scrollContainerRef.current;
//     if (scrollContainer) {
//       updateScrollWidth(); // Met à jour la largeur scrollable
//     }

//     window.addEventListener("resize", updateScrollWidth);

//     return () => {
//       window.removeEventListener("resize", updateScrollWidth);
//     };
//   }, []);

//   // // Transformer la position de défilement horizontal en mouvement pour le texte
//   const xTransform = useTransform(
//     scrollPositionTextDefilant,
//     [0, scrollWidth],
//     ["0%", "100%"] // Défile de la position initiale à droite
//   );

//   // 1. MotionValue pour le scroll horizontal global
//   // const globalScrollX = useMotionValue(0);

//   // useEffect(() => {
//   //   const handleScroll = () => {
//   //     globalScrollX.set(window.scrollX);
//   //   };
//   //   window.addEventListener("scroll", handleScroll, { passive: true });
//   //   return () => window.removeEventListener("scroll", handleScroll);
//   // }, [globalScrollX]);

//   const section2Ref = useRef<HTMLDivElement>(null);

//   // Suivi du scroll horizontal du container
//   const { scrollXProgress } = useScroll({
//     container: sectionRef,
//     target: section2Ref,
//     axis: "x",
//     offset: ["start end", "center center"], // 0 = section entre, 1 = section centrée
//   });

//   // Parallaxe pour chaque texte, avec décalage progressif
//   // Plus la valeur de "delay" est grande, plus le texte commence tard
//   const delays = [0, 0.15, 0.3]; // Décalage en progression du scroll
//   //   const slideDistance = 400; // Distance de glisse (px)

//   const xTransforms = [
//     useTransform(scrollXProgress, [0, 1], ["100%", "0%"]),
//     useTransform(scrollXProgress, [delays[1], 1], ["100%", "0%"]),
//     useTransform(scrollXProgress, [delays[2], 1], ["100%", "0%"]),
//   ];

//   return (
//     <section className="relative h-screen">
//       {/* image de fond */}
//       <Image
//         src={datas.aptitudes.skillz.bgSrc}
//         alt={datas.aptitudes.skillz.alt}
//         fill
//         className="object-cover -z-10"
//         loading="lazy"
//         quality={80}
//       />

//       {/* section avec titre et texte */}
//       <section
//         ref={scrollContainerRef}
//         className="h-screen pt-40  flex overflow-y-hidden items-center hide-scrollbar w-auto "
//         style={{ transition: "0.5s ease-out" }}
//       >
//         <section
//           className="text-white uppercase pl-5 lg:pl-14 h-full mr-40"
//           ref={sectionRef}
//         >
//           {/*SECTION avec titre et sous-titre */}
//           <section className="pt-20">
//             <h1 className="text-6xl lg:text-[100px] font-bold leading-none tracking-wider">
//               {datas.aptitudes.skillz.title}
//             </h1>
//             <h2 className="text-2xl lg:text-[40px] font-extralight max-w-[550px] leading-none tracking-wider pt-8">
//               {datas.aptitudes.skillz.subtitle}
//             </h2>
//           </section>
//           {/*SECTION texte défilant en arrière-plan */}
//           <motion.h3
//             className="absolute top-44 left-44  w-full -z-10 tracking-wide uppercase  opacity-60 whitespace-nowrap text-[300px] md:text-[400px] md:top-20 md:left-56 lg:left-[440px] xl:text-[500px] xl:top-0 2xl:top-52 2xl:text-[600px]"
//             style={{
//               x: xTransform, // Utilisation de la position de défilement horizontal
//             }}
//           >
//             <span
//               className="font-bigNoodle text-transparent stroke-white"
//               style={{
//                 WebkitTextStroke: "2px #581c87",
//               }}
//             >
//               {datas.aptitudes.skillz.grosText}
//             </span>
//           </motion.h3>
//         </section>
//         {/* section contenant les cartes */}
//         <section className="flex pb-32 gap-20 md:gap-28 lg:gap-52 mr-56">
//           {datas.aptitudes.cardsSkills.map((card, index) => (
//             <CardsSkills
//               key={index}
//               bgSrc={card.src}
//               title={card.title}
//               number={card.number}
//               scrollPosition={scrollPosition} // Passe la position de défilement horizontal à chaque carte
//             />
//           ))}
//         </section>
//         {/* texte de fin animé avant le footer */}
//         {/* <section
//           className="flex flex-col text-white uppercase font-bold md:text-[160px] min-w-[600px] flex-shrink-0 items-center justify-center leading-none md:w-[150vw] mr-"
//           style={{
//             lineHeight: 0.8,
//             letterSpacing: 0,
//           }}
//         >
//           {texts.map((text, index) => (
//             <motion.h3 key={index}>{text}</motion.h3>
//           ))}
//         </section> */}
//         <section
//           ref={section2Ref}
//           className="relative w-[140vw] h-screen flex items-center justify-center bg-purple-900 flex-shrink-0 flex-col"
//         >
//           {TEXTS.map((text, i) => (
//             <motion.h3
//               key={i}
//               style={{
//                 // x: xTransforms[i],
//                 position: "relative",
//               }}
//               className="text-white text-9xl md:text-8xl text-center font-bold w-full"
//             >
//               {text}
//             </motion.h3>
//           ))}
//         </section>
//         <LiberezPotentielProjet
//           bgSrc={datas.qrCode.liberezPotentielProjet.bgSrc}
//           classContent="w-[100vw] mr-64"
//         />
//         <Footer className="-rotate-90 fixed mr-32" classNameTexts="w-[400px]" />
//       </section>
//     </section>
//   );
// };

// export default Skillz;

"use client";

import React, { useEffect, useRef, useState } from "react";
import datas from "../../../data/datas";
import Image from "next/image";
import CardsSkills from "./CardsSkills";
import { motion, useTransform, useMotionValue, useScroll } from "framer-motion";
import Footer from "@/app/layout/footer/Footer";
import { LiberezPotentielProjet } from "../sectionQrCode";

const TEXTS = [
  "Tous ce dont",
  "vous avez besoin pour",
  "votre image de marque",
];

const Skillz = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [scrollWidth, setScrollWidth] = useState(1);
  const scrollPositionTextDefilant = useMotionValue(0);
 

  // MotionValue pour le scroll horizontal
  const scrollX = useMotionValue(0);

  useEffect(() => {
    const handleScroll = () => {
      if (scrollContainerRef.current) {
        scrollX.set(scrollContainerRef.current.scrollLeft);
      }
    };
    const node = scrollContainerRef.current;
    if (node) node.addEventListener("scroll", handleScroll);
    return () => {
      if (node) node.removeEventListener("scroll", handleScroll);
    };
  }, [scrollX]);

  useEffect(() => {
    const handleWheel = (event: WheelEvent) => {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollLeft += event.deltaY;
      }
    };

    const handleScroll = () => {
      if (scrollContainerRef.current) {
        const scrollLeft = scrollContainerRef.current.scrollLeft;
        setScrollPosition(scrollLeft);
        scrollPositionTextDefilant.set(scrollLeft);
      }
    };

    const scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      scrollContainer.addEventListener("wheel", handleWheel);
      scrollContainer.addEventListener("scroll", handleScroll);
    }

    return () => {
      if (scrollContainer) {
        scrollContainer.removeEventListener("wheel", handleWheel);
        scrollContainer.removeEventListener("scroll", handleScroll);
      }
    };
  }, [scrollPositionTextDefilant]);

  useEffect(() => {
    const updateScrollWidth = () => {
      if (scrollContainerRef.current) {
        setScrollWidth(
          scrollContainerRef.current.scrollWidth -
            scrollContainerRef.current.clientWidth
        );
      }
    };

    const scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      updateScrollWidth();
    }

    window.addEventListener("resize", updateScrollWidth);

    return () => {
      window.removeEventListener("resize", updateScrollWidth);
    };
  }, []);

  // Transformer la position de défilement horizontal en mouvement pour le texte
  const xTransform = useTransform(
    scrollPositionTextDefilant,
    [0, scrollWidth],
    ["0%", "100%"]
  );

  const section2Ref = useRef<HTMLDivElement>(null);

  // Suivi du scroll horizontal du container pour la section2
  const { scrollXProgress } = useScroll({
    container: scrollContainerRef,
    target: section2Ref,
    axis: "x",
    offset: ["start end", "center center"],
  });

  // Parallaxe pour chaque texte, avec décalage progressif
  const delays = [0, 0.15, 0.3];
  const xTransforms = [
    useTransform(scrollXProgress, [0, 1], ["100%", "0%"]),
    useTransform(scrollXProgress, [delays[1], 1], ["100%", "0%"]),
    useTransform(scrollXProgress, [delays[2], 1], ["100%", "0%"]),
  ];

  return (
    <section className="relative h-screen">
     
        {/* image de fond */}
        <Image
          src={datas.aptitudes.skillz.bgSrc}
          alt={datas.aptitudes.skillz.alt}
          fill
          className="object-cover -z-10"
          loading="lazy"
          quality={80}
        />

        {/* section avec titre et texte */}
        <section
          ref={scrollContainerRef}
          className="h-screen pt-40 flex overflow-y-hidden items-center hide-scrollbar w-auto"
          style={{ transition: "0.5s ease-out" }}
        >
          <section
            className="text-white uppercase pl-5 lg:pl-14 h-full mr-40"
            ref={sectionRef}
          >
            {/*SECTION avec titre et sous-titre */}
            <section className="pt-20">
              <h1 className="text-6xl lg:text-[100px] font-bold leading-none tracking-wider">
                {datas.aptitudes.skillz.title}
              </h1>
              <h2 className="text-2xl lg:text-[40px] font-extralight max-w-[550px] leading-none tracking-wider pt-8">
                {datas.aptitudes.skillz.subtitle}
              </h2>
            </section>
            {/*SECTION texte défilant en arrière-plan */}
            <motion.h3
              className="absolute top-44 left-44 w-full -z-10 tracking-wide uppercase opacity-60 whitespace-nowrap text-[300px] md:text-[400px] md:top-20 md:left-56 lg:left-[440px] xl:text-[500px] xl:top-0 2xl:top-52 2xl:text-[600px]"
              style={{
                x: xTransform,
              }}
            >
              <span
                className="font-bigNoodle text-transparent stroke-white"
                style={{
                  WebkitTextStroke: "2px #581c87",
                }}
              >
                {datas.aptitudes.skillz.grosText}
              </span>
            </motion.h3>
          </section>
          {/* section contenant les cartes */}
          <section className="flex pb-32 gap-20 md:gap-28 lg:gap-52 mr-">
            {datas.aptitudes.cardsSkills.map((card, index) => (
              <CardsSkills
                key={index}
                bgSrc={card.src}
                title={card.title}
                number={card.number}
                scrollPosition={scrollPosition}
              />
            ))}
          </section>
          {/* Section avec textes qui glissent au scroll horizontal */}
          <section
            ref={section2Ref}
            className="relative md:w-[120vw] h-screen flex items-center justify-center md:justify-start flex-shrink-0 flex-col pt-[12%]"
          >
            {TEXTS.map((text, i) => (
              <motion.h3
                key={i}
                style={{
                  x: xTransforms[i],
                  position: "relative",
                  lineHeight: 0.8,
                }}
                className="text-white uppercase
                 text-4xl md:text-[120px] 2xl:text-[200px] text-center font-bold w-full font-montserrat"
              >
                {text}
              </motion.h3>
            ))}
          </section>
          <LiberezPotentielProjet
            bgSrc={datas.qrCode.liberezPotentielProjet.bgSrc}
            classContent="w-[100vw] ml-64 mr-64"
          />
          <Footer
            className="-rotate-90 fixed mr-32"
            classNameTexts="w-[400px]"
          />
        </section>
    </section>
  );
};

export default Skillz;
