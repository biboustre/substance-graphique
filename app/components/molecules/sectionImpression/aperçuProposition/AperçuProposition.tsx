// "use client";

// import TitleMain from "../../../atoms/titles/TitleMain";
// import CardsAperçuProposition from "./CardsAperçuProposition";
// import data from "@/app/data/datas";

// const AperçuProposition: React.FC = () => {
//   return (
//     <section
//       className="relative bg-gradient-to-r from-black via-[#4a0d2e] to-[#581c34]  text-white py-32 parallaxe2"
//       style={{
//         backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.8), rgba(74, 13, 46, 0.8), rgba(88, 28, 52, 0.8)), url('${data.impression.aperçuProposition.bgSrc}')`,
//       }}
//     >
//       <TitleMain
//         className="mb-20"
//         title="un aperçu de ce que nous pouvons vous proposer"
//       />
//       <section className="relative grid grid-cols-1 md:grid-cols-2 justify- items-center px-[5%] py-20 gap-y-28 md:gap-y-[7vw] max-w-[2400px] md:px-3 lg:px-[5%] xl:px-28 md:flex flex-wrap mx-auto">
//         {data.impression.aperçuProposition.contentCards.map((card, index) => (
//           <CardsAperçuProposition
//             key={index}
//             index={index}
//             src={card.src}
//             alt={card.alt}
//             title={card.title}
//             text={card.text}
//             list={card.list}
//           />
//         ))}
//       </section>
//       <TitleMain
//         className="mt-28 max-w-[840px] mx-auto text-center"
//         title="vous guider et s'assurer que le produit final correspond exactement à vos attentes"
//       />
//     </section>
//   );
// };

// export default AperçuProposition;

"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import TitleMain from "../../../atoms/titles/TitleMain";
import CardsAperçuProposition from "./CardsAperçuProposition";
import data from "@/app/data/datas";

const AperçuProposition: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-20% 0px" });

  return (
    <section
      ref={sectionRef}
      className="relative bg-gradient-to-r from-black via-[#4a0d2e] to-[#581c34] text-white py-32 parallaxe2"
      style={{
        backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.8), rgba(74, 13, 46, 0.8), rgba(88, 28, 52, 0.8)), url('${data.impression.aperçuProposition.bgSrc}')`,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 160 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <TitleMain
          className="mb-20"
          title="un aperçu de ce que nous pouvons vous proposer"
        />
      </motion.div>
      <section className="relative grid grid-cols-1 md:grid-cols-2 justify- items-center px-[5%] py-20 gap-y-28 md:gap-y-[7vw] max-w-[2400px] md:px-3 lg:px-[5%] xl:px-28 md:flex flex-wrap mx-auto">
        {data.impression.aperçuProposition.contentCards.map((card, index) => (
          <CardsAperçuProposition
            key={index}
            index={index}
            src={card.src}
            alt={card.alt}
            title={card.title}
            text={card.text}
            list={card.list}
          />
        ))}
      </section>
        <TitleMain
          className="mt-28 max-w-[840px] mx-auto text-center"
          title="vous guider et s'assurer que le produit final correspond exactement à vos attentes"
        />
    </section>
  );
};

export default AperçuProposition;
