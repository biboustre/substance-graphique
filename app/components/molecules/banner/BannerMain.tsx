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
import { motion, useAnimation } from "framer-motion";
import useScrollAnimation from "@/app/hooks/use-Scroll-Animation";
import Image from "next/image";
import ImageSection from "../sectionsNative/sectionBannerNative/ImageSection";
import ButtonCircle from "@/app/features/ButtonCircle";
// import AnimatedText from "@/app/features/TextAnimation"; // Importez AnimatedText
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
  setBannerRef?: (ref: HTMLDivElement | null) => void;
}

const BannerMain: React.FC<BannerMainProps> = ({
  bgSrc = "",
  bgSrcMobile = "",
  alt = "",
  imgSrc = "",
  title,
  text = "",
  classNameDescription = "",
  // classNameTitle = "",
  videoSrc = "",
  classNameBgSrc = "",
  setBannerRef,
}) => {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    controls.start({
      y: 0,
      transition: {
        type: "spring",
        stiffness: 50,
        damping: 20,
      },
    });
  }, [controls]);

  useScrollAnimation(sectionRef, controls);

  useEffect(() => {
    if (setBannerRef) {
      setBannerRef(sectionRef.current);
    }
  }, [setBannerRef]);

  return (
    <section className="relative h-screen w-full bg-gradient-to-t from-black to-transparent">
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
            className={`hidden sm:block z-0  w-full h-[100vh] lg:object-right ${classNameBgSrc}`}
            priority
          />
          <Image
            src={bgSrcMobile}
            alt={alt}
            fill
            quality={100}
            className={` sm:hidden z-0  w-full h-[100vh] lg:object-right ${classNameBgSrc}`}
            priority
          />
        </figure>
      )}
      <figure className="absolute -bottom-72 -right-64 w-[900px] h-[900px] z-0 ">
        {imgSrc && <ImageSection imgSrc={imgSrc} altText="Image" />}
      </figure>
      <motion.section
        className={`${classNameDescription} absolute inset-0 flex flex-col items-center justify-center z-10 text-black text-center`}
      >
        {/* Remplacement de TitleBannerMain par AnimatedText */}
        {title && (
          <TextAnimation />
        )}
        {/* Remplacement du paragraphe par AnimatedText */}
        {text && (
          <p
            className="text-5xl 2xl:text-6xl mt-4 uppercase font-bigNoodle tracking-wider text-pink-300"
          >{text}</p>
        )}
      </motion.section>
      <div className="absolute bottom-0 left-0 w-full h-80 bg-gradient-to-t from-black to-transparent"></div>
      <ButtonCircle />
    </section>
  );
};

export default BannerMain;