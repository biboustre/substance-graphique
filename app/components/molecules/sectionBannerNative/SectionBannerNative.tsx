// import Image from "next/image";
// import TextSection from "./NativeSectionText";
// import ImageSection from "./NativeSectionImg";

// interface SectionBannerNativeProps {
//   bgSrc: string;
//   imgSrc: string;
//   title: string;
//   subtitle: string;
//   text: string;
//   href?: string;
// }

// const SectionBannerNative: React.FC<SectionBannerNativeProps> = ({
//   bgSrc,
//   imgSrc,
//   title,
//   subtitle,
//   text,
//   href = "",
// }) => {
//   return (
//     <section className="relative h-[100vh] w-full xl:h-[80vh]">
//       <Image
//         src={bgSrc}
//         alt="Background Image"
//         layout="fill"
//         objectFit="cover"
//         quality={80}
//         className="iamge-background z-0"
//         loading="lazy"
//       />
//       <section className="absolute inset-0 flex flex-col-reverse justify- sm:justify-center max-w-[1900px] mx-auto md:flex-row z-10 text-white w-full">
//         <TextSection
//           title={title}
//           subtitle={subtitle}
//           text={text}
//           href={href}
//         />
//         <ImageSection imgSrc={imgSrc} altText="Image" />
//       </section>
//     </section>
//   );
// };

// export default SectionBannerNative;

import Image from "next/image";
import React, { useEffect, useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import TextSection from "./NativeSectionText";
import ImageSection from "./NativeSectionImg";

interface SectionBannerNativeProps {
  bgSrc: string;
  imgSrc: string;
  title: string;
  subtitle: string;
  text: string;
  href?: string;
}

const SectionBannerNative: React.FC<SectionBannerNativeProps> = ({
  bgSrc,
  imgSrc,
  title,
  subtitle,
  text,
  href = "",
}) => {
  const controls = useAnimation();
  const bgControls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const offset = window.scrollY - rect.top;
        const maxOffset = rect.height - 20; // Limite de déplacement à 20px avant la fin de la section
        const y = Math.min(offset * 0.1, maxOffset * 0.1); // Limite le déplacement
        controls.start({ y: -y }); // Défilement vers le haut
        bgControls.start({ y: offset * 0.05 }); // Défilement léger de l'image de fond
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          window.addEventListener("scroll", handleScroll);
          controls.start({ y: 0 }); // Réinitialiser la position à 0 lorsqu'elle est visible
          bgControls.start({ y: 0 }); // Réinitialiser la position de l'image de fond à 0
        } else {
          window.removeEventListener("scroll", handleScroll);
          controls.start({ y: 100 }); // Initialiser la position en bas lorsqu'elle n'est pas visible
          bgControls.start({ y: 0 }); // Réinitialiser la position de l'image de fond à 0
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
      window.removeEventListener("scroll", handleScroll);
    };
  }, [controls, bgControls]);

  return (
    <section
      ref={sectionRef}
      className="relative h-[100vh] w-full xl:h-[80vh] overflow-hidden"
    >
      <motion.div
        animate={bgControls}
        className="absolute inset-0 w-full h-full"
        style={{ willChange: "transform" }}
      >
        <Image
          src={bgSrc}
          alt="Background Image"
          layout="fill"
          objectFit="cover"
          quality={80}
          className="z-0"
          loading="lazy"
        />
      </motion.div>
      <motion.section
        initial={{ y: 100 }} // Initialiser la position en bas
        animate={controls}
        className="absolute inset-0 flex flex-col-reverse justify-center max-w-[1900px] mx-auto md:flex-row z-10 text-white w-full"
        style={{ willChange: "transform" }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }} // Ajoutez une transition pour un défilement fluide
      >
        <TextSection
          title={title}
          subtitle={subtitle}
          text={text}
          href={href}
        />
        <ImageSection imgSrc={imgSrc} altText="Image" />
      </motion.section>
    </section>
  );
};

export default SectionBannerNative;
