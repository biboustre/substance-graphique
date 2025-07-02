// "use client";

// import React from "react";
// import Image from "next/image";
// import data from "@/app/data/datas";

// function InfosImpression() {
//   return (
//     <section
//       className="relative h-auto flex items-center justify-center py-20 px-1 md:px-0  parallaxe2"
//       style={{backgroundImage: 'url("/images/native/bg-comportement-substance.webp")', filter: "brightness()",}}
//     >
//       <section className="flex flex-wrap lg:flex-nowrap lg:flex-row gap-20 sm:gap-40 md:gap-16 lg:gap-5 2xl:gap-20">
//         {data.impression.infosImpression.icons.map((icon, index) => (
//           <section key={index} className="flex flex-col items-center w-[200px] lg:w-auto mx-auto  lg:gap-10 text-white ">
//             <figure
//               key={index}
//               className="flex flex-col items-center gap-2 text-center xl:h-[150px] 2xl:h-[190px]"
//             >
//               <Image
//                 src={icon.src}
//                 alt="icon"
//                 width={200}
//                 height={200}
//                 quality={80}
//                 loading="lazy"
//                 className="w-20 h-20 xl:w-28 xl:h-28 2xl:w-24 2xl:h-24"
//               />
//               <figcaption className=" ">
//                 <h2 className="font-bold text-[16px] lg:text-[13px]  xl:text-[18px] 2xl:text-[24px] font-montserrat max-w-[200px]">
//                   {icon.title}
//                 </h2>
//               </figcaption>
//             </figure>
//             <p className="text-center text-[14px] text-zinc-100  md:text-[13px] xl:w-auto 2xl:text-base 2xl:max-w-[220px] 2xl:font-medium font-montserrat max-w-[160px]">
//               {icon.text}
//             </p>
//           </section>
//         ))}
//       </section>
//     </section>
//   );
// }

// export default InfosImpression;



"use client";

import React from "react";
import Image from "next/image";
import data from "@/app/data/datas";
import { motion } from "framer-motion";

const containerVariants = {
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1,
    },
  },
};
const itemVariantsLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
};
const itemVariantsUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

function InfosImpression() {
  return (
    <section
      className="relative h-auto flex items-center justify-center py-20 px-1 md:px-0 parallaxe2"
      style={{
        backgroundImage: 'url("/images/native/bg-comportement-substance.webp")',
        filter: "brightness()",
      }}
    >
      {/* Desktop: slide from left, cascade */}
      <motion.section
        className="hidden lg:flex flex-wrap lg:flex-nowrap lg:flex-row gap-20 sm:gap-40 md:gap-16 lg:gap-5 2xl:gap-20"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {data.impression.infosImpression.icons.map((icon, index) => (
          <motion.section
            key={index}
            variants={itemVariantsLeft}
            className="flex flex-col items-center w-[200px] lg:w-auto mx-auto  lg:gap-10 text-white"
          >
            <figure className="flex flex-col items-center gap-2 text-center xl:h-[150px] 2xl:h-[190px]">
              <Image
                src={icon.src}
                alt="icon"
                width={200}
                height={200}
                quality={80}
                loading="lazy"
                className="w-20 h-20 xl:w-28 xl:h-28 2xl:w-24 2xl:h-24"
              />
              <figcaption>
                <h2 className="font-bold text-[16px] lg:text-[13px]  xl:text-[18px] 2xl:text-[24px] font-montserrat max-w-[200px]">
                  {icon.title}
                </h2>
              </figcaption>
            </figure>
            <p className="text-center text-[14px] text-zinc-100  md:text-[13px] xl:w-auto 2xl:text-base 2xl:max-w-[220px] 2xl:font-medium font-montserrat max-w-[160px]">
              {icon.text}
            </p>
          </motion.section>
        ))}
      </motion.section>
      {/* Mobile: slide from bottom, chaque élément individuellement */}
      <section className="flex lg:hidden flex-wrap flex-row gap-10 sm:gap-16 md:gap-16">
        {data.impression.infosImpression.icons.map((icon, index) => (
          <motion.section
            key={index}
            variants={itemVariantsUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col items-center w-[200px] mx-auto gap-6 text-white"
          >
            <figure className="flex flex-col items-center gap-2 text-center xl:h-[150px] 2xl:h-[190px]">
              <Image
                src={icon.src}
                alt="icon"
                width={200}
                height={200}
                quality={80}
                loading="lazy"
                className="w-20 h-20 xl:w-28 xl:h-28 2xl:w-24 2xl:h-24"
              />
              <figcaption>
                <h2 className="font-bold text-[16px] xl:text-[18px] 2xl:text-[24px] font-montserrat max-w-[200px]">
                  {icon.title}
                </h2>
              </figcaption>
            </figure>
            <p className="text-center text-[14px] text-zinc-100 2xl:text-base 2xl:max-w-[220px] 2xl:font-medium font-montserrat max-w-[160px]">
              {icon.text}
            </p>
          </motion.section>
        ))}
      </section>
    </section>
  );
}

export default InfosImpression;