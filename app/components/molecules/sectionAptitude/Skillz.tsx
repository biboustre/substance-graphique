// "use client";

// import React, { useEffect, useRef } from "react";
// import datas from "../../../data/datas";
// import Image from "next/image";
// import CardsSkills from "./CardsSkills";
// import { motion, useAnimation } from "framer-motion";
// import Footer from "@/app/layout/footer/Footer";

// const Skillz = () => {
//   const controls = useAnimation();
//   const sectionRef = useRef<HTMLDivElement>(null);
//   const scrollContainerRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           controls.start((i) => ({
//             x: 0,
//             opacity: 1,
//             transition: {
//               delay: i * 0.3,
//               type: "spring",
//               stiffness: 50,
//               damping: 20,
//             },
//           }));
//           document.body.style.overflowY = "hidden"; // Désactivation du défilement vertical
//         } else {
//           controls.start((i) => ({
//             x: 100,
//             opacity: 0,
//             transition: {
//               delay: i * 0.3,
//               type: "spring",
//               stiffness: 50,
//               damping: 20,
//             },
//           }));
//           document.body.style.overflowY = "auto"; // Réactivation du défilement vertical
//         }
//       },
//       { threshold: 0.5 }
//     );

//     if (sectionRef.current) {
//       observer.observe(sectionRef.current);
//     }

//     return () => {
//       if (sectionRef.current) {
//         observer.unobserve(sectionRef.current);
//       }
//       document.body.style.overflowY = "auto"; // Réactivation du défilement vertical lors du démontage
//     };
//   }, [controls]);

//   useEffect(() => {
//     const handleWheel = (event: WheelEvent) => {
//       if (scrollContainerRef.current) {
//         scrollContainerRef.current.scrollLeft += event.deltaY;
//       }
//     };

//     const scrollContainer = scrollContainerRef.current;
//     if (scrollContainer) {
//       scrollContainer.addEventListener("wheel", handleWheel);
//     }

//     return () => {
//       if (scrollContainer) {
//         scrollContainer.removeEventListener("wheel", handleWheel);
//       }
//     };
//   }, []);

//   useEffect(() => {
//     const handleScroll = () => {
//       if (scrollContainerRef.current) {
//         const scrollLeft = scrollContainerRef.current.scrollLeft;
//         document.documentElement.style.setProperty(
//           "--scroll-x",
//           `${scrollLeft}px`
//         );
//       }
//     };

//     if (scrollContainerRef.current) {
//       scrollContainerRef.current.addEventListener("scroll", handleScroll);
//     }

//     return () => {
//       if (scrollContainerRef.current) {
//         scrollContainerRef.current.removeEventListener("scroll", handleScroll);
//       }
//     };
//   }, []);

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
//         className="h-screen pt-40 flex overflow-y-hidden items-center hide-scrollbar w-auto gap-40"
//       >
//         <section className=" text-white uppercase pl-5 lg:pl-32 ">
//           <h1 className="text-5xl md:text- lg:text-[130px] font-bold leading-none tracking-wider">
//             {datas.aptitudes.skillz.title}
//           </h1>
//           <h2 className="text-2xl md:text- lg:text-[50px] font-extralight max-w-[550px] leading-none tracking-wider pt-8">
//             {datas.aptitudes.skillz.subtitle}
//           </h2>
//           <h3
//             className="text-transparent stroke-white font-bigNoodle text-void"
//             style={{
//               WebkitTextStroke: "2px white",
//             }}
//           >
//             {datas.aptitudes.skillz.grosText}
//           </h3>
//         </section>
//         {/* section contenat les cards */}
//         <section className="flex gap-20 md:gap-28">
//           {datas.aptitudes.cardsSkills.map((card, index) => (
//             <CardsSkills
//               key={index}
//               bgSrc={card.src}
//               // alt={card.alt}
//               title={card.title}
//               number={card.number}
//             />
//           ))}
//         </section>
//         {/* text de fin animé avant le footer */}
//         <section ref={sectionRef} className="flex flex-col mr-60">
//           {datas.aptitudes.textEndSkills.map((text, index) => (
//             <motion.p
//               key={index}
//               custom={index}
//               initial={{ x: -100, opacity: 0 }}
//               animate={controls}
//               className="text-white md:text-[100px] leading-none uppercase text-center font-extrabold w-[1100px]"
//             >
//               {text}
//             </motion.p>
//           ))}
//         </section>
//         <Footer className="-rotate-90 fixed mr-32" classNameTexts="w-[400px]" />
//       </section>
//     </section>
//   );
// };

// export default Skillz;


// ___________________________________________________________________________________________________________________


"use client";

import React, { useEffect, useRef, useState } from "react";
import datas from "../../../data/datas";
import Image from "next/image";
import CardsSkills from "./CardsSkills";
import { motion, useAnimation } from "framer-motion";
import Footer from "@/app/layout/footer/Footer";

const Skillz = () => {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [scrollPosition, setScrollPosition] = useState(0); // État pour suivre la position de défilement horizontal

  useEffect(() => {
    const handleWheel = (event: WheelEvent) => {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollLeft += event.deltaY;
      }
    };

    const handleScroll = () => {
      if (scrollContainerRef.current) {
        const scrollLeft = scrollContainerRef.current.scrollLeft;
        setScrollPosition(scrollLeft); // Met à jour la position de défilement horizontal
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
  }, []);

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
        className="h-screen pt-40  flex overflow-y-hidden items-center hide-scrollbar w-auto gap-40 "
        style={{ transition: "0.5s ease-out" }}
      >
        <section className="text-white uppercase pl-5 lg:pl-32">
          <h1 className="text-5xl md:text- lg:text-[130px] font-bold leading-none tracking-wider">
            {datas.aptitudes.skillz.title}
          </h1>
          <h2 className="text-2xl md:text- lg:text-[50px] font-extralight max-w-[550px] leading-none tracking-wider pt-8">
            {datas.aptitudes.skillz.subtitle}
          </h2>
          <h3
            className="text-transparent stroke-white font-bigNoodle text-void"
            style={{
              WebkitTextStroke: "2px white",
            }}
          >
            {datas.aptitudes.skillz.grosText}
          </h3>
        </section>
        {/* section contenant les cartes */}
        <section className="flex pb-32 gap-20 md:gap-28 lg:gap-52">
          {datas.aptitudes.cardsSkills.map((card, index) => (
            <CardsSkills
              key={index}
              bgSrc={card.src}
              title={card.title}
              number={card.number}
              scrollPosition={scrollPosition} // Passe la position de défilement horizontal à chaque carte
            />
          ))}
        </section>
        {/* texte de fin animé avant le footer */}
          <section
            ref={sectionRef}
            className="flex flex-col mr-60"
          >
            {datas.aptitudes.textEndSkills.map((text, index) => (
              <motion.p
                key={index}
                custom={index}
                initial={{ x: -100, opacity: 0 }}
                animate={controls}
                className="text-white md:text-[100px] leading-none uppercase text-center font-extrabold w-[120vw]"
              >
                {text}
              </motion.p>
            ))}
          </section>
        <Footer className="-rotate-90 fixed mr-32" classNameTexts="w-[400px]" />
      </section>
    </section>
  );
};

export default Skillz;

// _____________________________________________________________________________________________________________________



