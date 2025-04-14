// "use client";

// import React, { useEffect, useRef } from "react";
// import { motion, useAnimation } from "framer-motion";
// import useScrollAnimation from "@/app/hooks/use-Scroll-Animation";
// import Image from "next/image";
// import ImageSection from "../sectionsNative/sectionBannerNative/ImageSection";
// import ButtonCircle from "@/app/features/ButtonCircle";
// import TitleBannerMain from "../../atoms/titles/TitleBannerMain";

// interface BannerMainProps {
//   bgSrc?: string;
//   alt?: string
//   imgSrc?: string;
//   title?: string;
//   text?: string;
//   videoSrc?: string;
//   classNameDescription?: string;
//   classNameTitle?: string;
//   classNameBgSrc?: string;
//   setBannerRef?: (ref: HTMLDivElement | null) => void;
// }

// const BannerMain: React.FC<BannerMainProps> = ({
//   bgSrc = "",
//   alt = "",
//   imgSrc = "",
//   title,
//   text = "",
//   classNameDescription = "",
//   classNameTitle = "",
//   videoSrc = "",
//   classNameBgSrc = "",
//   setBannerRef,
// }) => {

//   const controls = useAnimation();
//   const sectionRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     controls.start({
//       y: 0,
//       transition: {
//         type: "spring",
//         stiffness: 50,
//         damping: 20,
//       },
//     });
//   }, [controls]);

//   useScrollAnimation(sectionRef, controls);

//   useEffect(() => {
//     if (setBannerRef) {
//       setBannerRef(sectionRef.current);
//     }
//   }, [setBannerRef]);

//   return (
//       <section className="relative h-screen w-full bg-gradient-to-t from-black to-transparent">
//         {videoSrc ? (
//           <video
//             autoPlay
//             loop
//             muted
//             playsInline
//             className="size-full sm:object-cover"
//           >
//             <source src={videoSrc} type="video/mp4" />
//           </video>
//         ) : (
//           <figure>
//             <Image
//               src={bgSrc}
//               alt={alt}
//               fill
//               quality={80}
//               className={`z-0  w-full h-[100vh] lg:object-right ${classNameBgSrc}`}
//               priority
//             />
//           </figure>
//         )}
//         <figure className="absolute -bottom-72 -right-64 w-[900px] h-[900px] z-0 ">
//           {imgSrc && <ImageSection imgSrc={imgSrc} altText="Image" />}
//         </figure>
//         <motion.section
//           className={`${classNameDescription} absolute inset-0 flex flex-col items-center justify-center z-10 text-white text-center`}
//         >
//           <TitleBannerMain title={title} className={classNameTitle} />
//           {text && (
//             <p className="text-5xl 2xl:text-6xl mt-4 uppercase font-bigNoodle tracking-wider text-pink-300">
//               {text}
//             </p>
//           )}
//         </motion.section>
//         <div className="absolute bottom-0 left-0 w-full h-80 bg-gradient-to-t from-black to-transparent"></div>
//         <ButtonCircle />
//       </section>
//   );
// };

// export default BannerMain;


"use client";

import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import ButtonCircle from "@/app/features/ButtonCircle";
import TextAnimation from "@/app/features/TextAnimation";

interface BannerMainProps {
  bgSrc?: string;
  bgSrcMobile?: string;
  alt?: string;
  imgSrc?: string;
  title?: string;
  text?: string;
  videoSrc?: string;
  classNameDescription?: string;
  classNameTitle?: string;
  classNameBgSrc?: string;
  textDefilant?: string;
  setBannerRef?: (ref: HTMLDivElement | null) => void;
}

const BannerMain: React.FC<BannerMainProps> = ({
  bgSrc = "",
  bgSrcMobile = "",
  alt = "",
  // imgSrc = "",
  title,
  text = "",
  classNameDescription = "",
  videoSrc = "",
  classNameBgSrc = "",
  textDefilant = "",
  setBannerRef,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Utilisation de Framer Motion pour suivre le défilement
  const { scrollYProgress } = useScroll({
    target: sectionRef, // Suivre le défilement de cette section
    offset: ["start end", "end start"], // Début et fin de l'animation
  });

  // Transformer la progression du défilement en mouvement horizontal
  const xTransform = useTransform(scrollYProgress, [0, 1], ["100%", "-100%"]);

  useEffect(() => {
    if (setBannerRef) {
      setBannerRef(sectionRef.current);
    }
  }, [setBannerRef]);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full bg-gradient-to-t from-black to-transparent overflow-hidden"
    >
      {/* Image ou vidéo de fond */}
      {videoSrc ? (
        <video
          autoPlay
          loop
          muted
          playsInline
          className="size-full sm:object-cover"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      ) : (
        <figure>
          <Image
            src={bgSrc}
            alt={alt}
            fill
            quality={100}
            className={`hidden sm:block z-0 w-full h-[100vh] lg:object-right ${classNameBgSrc}`}
            priority
          />
          <Image
            src={bgSrcMobile}
            alt={alt}
            fill
            quality={100}
            className={`sm:hidden z-0 w-full h-[100vh] lg:object-right ${classNameBgSrc}`}
            priority
          />
        </figure>
      )}

      {/* Texte défilant en arrière-plan */}
      <motion.p
        className="absolute top-2/4 left-64 w-full text-center z-0 text-[200px] font-bold font-bigNoodle tracking-wide uppercase text-white opacity-60 whitespace-nowrap sm:text-[250px] xl:text-[300px]"
        style={{ x: xTransform }} // L'animation suit le défilement
      >
        {textDefilant}
      </motion.p>

      {/* Contenu principal */}
      <motion.section
        className={`${classNameDescription} absolute inset-0 flex flex-col items-center justify-center z-10 text-black text-center`}
      >
        {title && <TextAnimation text={title}  />}
        {text && (
          <p className="text-5xl 2xl:text-6xl mt-4 uppercase font-bigNoodle tracking-wider text-pink-300">
            {text}
          </p>
        )}
      </motion.section>

      {/* Gradient en bas */}
      <div className="absolute bottom-0 left-0 w-full h-80 bg-gradient-to-t from-black to-transparent"></div>

      <ButtonCircle />
    </section>
  );
};

export default BannerMain;
