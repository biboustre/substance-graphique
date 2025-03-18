// "use client";

// import React from "react";
// import Image from "next/image";
// import dataTextes from "../../../../data/datas";
// import CardInfoQR from "./CardInfoQR";

// function SectionCardInfoQR() {
//   return (
//     <section
//       className="h-auto relative py-28 parallaxe2"
//       style={{ backgroundImage: "url('/images/wave ok.webp')" }}
//     >
//       {/* <Image
//         src={dataTextes.qrCode.sectionCardInfoQR.bgSrc}
//         alt={dataTextes.qrCode.sectionCardInfoQR.bgSrc}
//         style={{ objectFit: "cover" }}
//         fill
//         loading="lazy"
//         className="-z-10"
//       /> */}
//       <Image
//         src={dataTextes.qrCode.sectionCardInfoQR.imgSrc}
//         alt={dataTextes.qrCode.sectionCardInfoQR.imgSrc}
//         width={450}
//         height={450}
//         loading="lazy"
//         className="absolute z-0 inset-0 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-60 xl:opacity-100"
//       />
//         <section className="flex flex-col justify-center items-center gap-y-14 md:flex-row sm:gap-x-0 md:gap-x-[500px] flex-wrap w-full max-w-[1400px] mx-auto">
//           {dataTextes.qrCode.sectionCardInfoQR.cards.map((card, index) => (
//             <CardInfoQR
//               key={index}
//               iconSrc={card.iconSrc}
//               altIconSrc={card.altIcon}
//               title={card.title}
//               text={card.text}
//               className={`${
//                 index === 1 ? "mb-60" : index === 2 ? "mt-60" : ""
//               } md:mb-0 md:mt-0`}
//             />
//           ))}
//         </section>
//     </section>
//   );
// }

// export default SectionCardInfoQR;

"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import dataTextes from "../../../../data/datas";
import CardInfoQR from "./CardInfoQR";

const SectionCardInfoQR: React.FC = () => {
  const variants = {
    hidden: { opacity: 0, y:300 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section
      className="h-auto relative py-28 parallaxe2"
      style={{ backgroundImage: "url('/images/wave ok.webp')" }}
    >
      <Image
        src={dataTextes.qrCode.sectionCardInfoQR.imgSrc}
        alt={dataTextes.qrCode.sectionCardInfoQR.imgSrc}
        width={450}
        height={450}
        loading="lazy"
        className="absolute z-0 inset-0 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-60 xl:opacity-100"
      />
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.2, duration: 1.5 }}
        variants={variants}
        className="flex flex-col justify-center items-center gap-y-14 md:flex-row sm:gap-x-0 md:gap-x-[500px] flex-wrap w-full max-w-[1400px] mx-auto"
      >
        {dataTextes.qrCode.sectionCardInfoQR.cards.map((card, index) => (
          <CardInfoQR
            key={index}
            iconSrc={card.iconSrc}
            altIconSrc={card.altIcon}
            title={card.title}
            text={card.text}
            className={`${
              index === 1 ? "mb-60" : index === 2 ? "mt-60" : ""
            } md:mb-0 md:mt-0`}
          />
        ))}
      </motion.section>
    </section>
  );
};

export default SectionCardInfoQR;
