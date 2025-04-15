// 'use client';

// import Image from "next/image";
// import React, { useRef } from "react";
// import { motion, useAnimation, useInView } from "framer-motion";
// import useScrollAnimation from "@/app/hooks/use-Scroll-Animation";
// // import ImageSection from "./sectionBannerNative/ImageSection";
// import Link from "next/link";

// interface PotentielProjetNativeProps {
//   text: string;
//   href?: string;
//   textLien?: string;
// }

// function PotentielProjetNative({ text, href, textLien }: PotentielProjetNativeProps) {
//   const controls = useAnimation();
//   const sectionRef = useRef<HTMLDivElement>(null);
//   const imgRef = useRef<HTMLDivElement>(null);
//   const isInView = useInView(sectionRef, { once: false });
//   const isImgInView = useInView(imgRef, { once: false });

//   const bgSrc2 = "/images/illustration-paralax-2.webp";
//   const bgSrc = "/images/illustration-paralax3.webp";
//   const imgSrc = "/images/illustration-paralax-1.5.webp";

//   React.useEffect(() => {
//     if (isInView) {
//       controls.start("animate");
//     }
//   }, [isInView, controls]);

//   useScrollAnimation(sectionRef, controls);

//   const variants = {
//     initial: { opacity: 0, y: 500 },
//     animate: { opacity: 1, y: 0 },
//   };

//   return (
//     <section
//       ref={sectionRef}
//       className="relative h-screen w-full  overflow-hidden"
//     >
//       <figure
//         style={{ willChange: "transform" }}
//         className="absolute inset-0 w-full h-full"
//       >
//         {/* Bannière montagne en arrière plan */}
//         {bgSrc && (
//           <Image
//             src={bgSrc}
//             alt="Background Image"
//             fill
//             quality={100}
//             loading="lazy"
//             className="object-cover absolute inset-0 -z-10"
//           />
//         )}
//         {/* Bannière avec les imeubles en premier plan */}
//         {bgSrc2 && (
//           <motion.section
//             initial={{ y: 100 }}
//             animate={controls}
//             style={{ willChange: "transform" }}
//             transition={{ type: "spring", stiffness: 50, damping: 20 }}
//             className="absolute inset-0 w-full h-full z-20"
//           >
//             <Image
//               src={bgSrc2}
//               alt="Background Image"
//               fill
//               quality={100}
//               loading="lazy"
//               className=" object-left object-cover"
//             />
//             {/*SECTION TITRE et TEXT de la bannière */}
//             <section className="flex flex-col items-center justify-center gap-10 text-white h-full absolute inset-0 z-50 font-bold font-bigNoodle pb-36">
//               <h1 className="uppercase text-white text-5xl xl:text-[70px] tracking-wider max-w-[800px] text-center ">
//                 {text}
//               </h1>
//               {href && (
//                 <Link href={href} className="text-3xl tracking-widest border-2 rounded-full px-7 py-2">
//                   {textLien}
//                 </Link>
//               )}
//             </section>
//           </motion.section>
//         )}
//       </figure>
//       {/*SECTION image de la boule de peinture */}
// <motion.figure
//   ref={imgRef}
//   initial="initial"
//   animate={isImgInView ? "animate" : "initial"}
//   variants={variants}
//   className="absolute -bottom-5 w-full flex justify-center"
//   transition={{ type: "spring", stiffness: 50, damping: 20, delay: 1.0 }}
// >
//   {/* il faut redecouper l'image correctement (rasé les bors car sinon le lien n'est pas cliquable) */}
//   <Image
//     src={imgSrc}
//     alt="Image"
//     quality={100}
//     loading="lazy"
//     width={1000}
//     height={1000}
//     className=""
//   />
// </motion.figure>
//     </section>
//   );
// }

// export default PotentielProjetNative;

"use client";

import Image from "next/image";
import React, { useRef, useState, useEffect } from "react";
// import Link from "next/link";
import { motion, useAnimation, useInView } from "framer-motion";
import useScrollAnimation from "@/app/hooks/use-Scroll-Animation";
import Btn from "../../atoms/buttons/Btn";

interface PotentielProjetNativeProps {
  text: string;
  href?: string;
  textLien?: string;
}

function PotentielProjetNative({
  text,
}: // href,
// textLien,
PotentielProjetNativeProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [translateY, setTranslateY] = useState(100); // Initialement cachée (en bas)
  const controls = useAnimation();
  const imgRef = useRef<HTMLDivElement>(null);

  useScrollAnimation(sectionRef, controls);

  const bgSrc2 = "/images/illustration-paralax-2.webp";
  const bgSrc = "/images/illustration-paralax3.webp";
  const imgSrc = "/images/New-images-&-mobile/boule-substance.webp";

  const variants = {
    initial: { opacity: 0, y: 200 },
    animate: { opacity: 1, y: 0 },
  };

  const isImgInView = useInView(imgRef, { once: false });

  // Gestionnaire de défilement pour calculer la position de l'image
  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        // Si la section est visible dans la fenêtre
        if (rect.top < windowHeight && rect.bottom > 0) {
          const progress =
            1 - Math.min(Math.max(rect.top / windowHeight, 0), 1); // Progression entre 0 et 1
          setTranslateY((1 - progress) * 100); // Ajustez le facteur pour contrôler la vitesse
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden"
    >
      {/* Image de fond */}
      <figure
        style={{ willChange: "transform" }}
        className="absolute inset-0 w-full h-full"
      >
        {bgSrc && (
          <Image
            src={bgSrc}
            alt="Background Image"
            fill
            quality={100}
            loading="lazy"
            className="object-cover absolute inset-0 -z-10"
          />
        )}
      </figure>

      {/* Bannière avec les immeubles en premier plan */}
      {bgSrc2 && (
        <figure
          style={{
            transform: `translateY(${translateY}%)`, // Applique la transformation en fonction du scroll
            willChange: "transform",
          }}
          className="absolute inset-0 w-full h-full z-20"
        >
          <Image
            src={bgSrc2}
            alt="Foreground Image"
            fill
            quality={100}
            loading="lazy"
            className="object-left object-cover"
          />
        </figure>
      )}

      {/* Texte et bouton */}
      <section className="flex flex-col items-center justify-center gap-10 text-white h-full absolute inset-0 z-50 font-bigNoodle pb-36">
        <h1 className="uppercase text-white text-5xl xl:text-[70px] max-w-[800px] text-center">
          {text}
        </h1>
        {/* {href && (
          <Link
            href={href}
            className="text-3xl tracking-widest border-2 rounded-full px-7 py-2"
          >
            {textLien}
          </Link>
        )} */}
        <Btn
          href="contact"
          className="text-3xl tracking-widest border-2 rounded-full px-7 py-2 text-white hover:bg-white hover:text-black "
        >
          CONTACT
        </Btn>
      </section>

      {/* Image de la boule de peinture */}
      <motion.figure
        ref={imgRef}
        initial="initial"
        animate={isImgInView ? "animate" : "initial"}
        variants={variants}
        className="absolute bottom-10 w-full flex justify-center z-20"
        transition={{ type: "spring", stiffness: 50, damping: 20, delay: 1.0 }}
      >
        {/* il faut redecouper l'image correctement (rasé les bors car sinon le lien n'est pas cliquable) */}
        <Image
          src={imgSrc}
          alt="Image"
          quality={100}
          loading="lazy"
          width={1000}
          height={1000}
          className="h-[250px] w-[350px]"
        />
      </motion.figure>
    </section>
  );
}

export default PotentielProjetNative;
