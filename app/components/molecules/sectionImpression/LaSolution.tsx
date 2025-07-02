// "use client";

// import React from "react";
// import SubtitleMain from "../../atoms/SubtitleMain";
// import TitleMain from "../../atoms/titles/TitleMain";
// import data from "@/app/data/datas";
// import Accordéon from "@/app/features/Accordéon";
// // import Image from "next/image";
// import Btn from "../../atoms/buttons/Btn";
// import SlideUpReveal from "@/app/features/SlideUpReveal";
// import ScrollingText from "@/app/features/ScrollingText";
// import Image from "next/image";

// function TheSolution() {
//   return (
//     <SlideUpReveal
//       className="relative h-auto  text-white bg-gradient-to-r from-black via-[#4a0d2e] to-[#581c34]"
//       style={{
//         backgroundImage:
//           "linear-gradient(to right, rgba(0, 0, 0, 0.8), rgba(74, 13, 46, 0.8), rgba(88, 28, 52, 0.8)), ",
//       }}
//     >
//       <figure className="absolute inset-0 z-0 w-full h-full opacity-50">
//         <Image
//           src="/images/imprimerie/fond-sushi.webp"
//           alt="fond sushi"
//           width={800}
//           height={800}
//           className="brightness-50 absolute top-[27%] right-0"
//           quality={100}
//           loading="lazy"
//         />
//       </figure>
//       <section className="relative flex flex-col z-20 items-center justify-center w-full pt-28">
//         <section>
//           <SubtitleMain
//             subtitle={data.impression.solution.subtitle}
//             className="text-center font-bigNoodle font-normal px-3 md:px-0 md:text-[35px] lg:text-[50px]"
//           />
//           <TitleMain
//             title={data.impression.solution.title}
//             className="text-fuchsia-300 md:text-[75px] lg:text-[130px]"
//           />
//           <h3 className="text-center py-20 font-bold font-montserrat text-xl px-2 md:px-0 lg:text-4xl 2xl:text-[40px]">
//             {data.impression.solution.text}
//           </h3>
//         </section>

//         <section className="sm:px-10">
//           {data.impression.solution.accordéons.map((accordéon, index) => (
//             <Accordéon
//               key={index}
//               title={accordéon.title}
//               content={accordéon.content}
//               className="w-[90%] md:w-full mx-auto py-"
//               classContainerTitle="gap-3"
//               classNameTitle="sm:text-lg md:text-2xl 2xl:text-[28px]"
//               subtitle={accordéon.subtitle}
//               index={index}
//               lastIndex={data.impression.solution.accordéons.length - 1}
//             />
//           ))}
//         </section>
//         <Btn
//           href="/contact"
//           className=" mt-24 py-3 px-5 rounded-full font-bold font-bigNoodle text-3xl tracking-wider border-2 hover:text-black hover:bg-white transition duration-300 hover:scale-110"
//         >
//           DEVIS GRATUIT
//         </Btn>
//           <ScrollingText
//             text="- laboratoire créatif substance graphique"
//             className="mt-20"
//           />
//           <ScrollingText
//             text="- le laboratoire créatif substance graphique"
//             className=""
//             direction="right"
//             speed={450}
//           />
//       </section>
//     </SlideUpReveal>
//   );
// }

// export default TheSolution;





"use client";

import React from "react";
import SubtitleMain from "../../atoms/SubtitleMain";
import TitleMain from "../../atoms/titles/TitleMain";
import data from "@/app/data/datas";
import Accordéon from "@/app/features/Accordéon";
import Btn from "../../atoms/buttons/Btn";
import ScrollingText from "@/app/features/ScrollingText";
import Image from "next/image";
import { motion } from "framer-motion";

function TheSolution() {
  // Variantes d'animation
  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
        delayChildren: 0.1,
      },
    },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };
  const accordionContainerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.18,
        delayChildren: 0.8,
      },
    },
  };

  return (
    <section
      className="relative h-auto  text-white bg-gradient-to-r from-black via-[#4a0d2e] to-[#581c34]"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(0, 0, 0, 0.8), rgba(74, 13, 46, 0.8), rgba(88, 28, 52, 0.8)), ",
      }}
    >
      <figure className="absolute inset-0 z-0 w-full h-full opacity-50">
        <Image
          src="/images/imprimerie/fond-sushi.webp"
          alt="fond sushi"
          width={800}
          height={800}
          className="brightness-50 absolute top-[27%] right-0"
          quality={100}
          loading="lazy"
        />
      </figure>
      <motion.section
        className="relative flex flex-col z-20 items-center justify-center w-full pt-28"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <section>
          <motion.div variants={itemVariants}>
            <SubtitleMain
              subtitle={data.impression.solution.subtitle}
              className="text-center font-bigNoodle font-normal px-3 md:px-0 md:text-[35px] lg:text-[50px]"
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <TitleMain
              title={data.impression.solution.title}
              className="text-fuchsia-300 md:text-[75px] lg:text-[130px]"
            />
          </motion.div>
          <motion.h3
            variants={itemVariants}
            className="text-center py-20 font-bold font-montserrat text-xl px-2 md:px-0 lg:text-4xl 2xl:text-[40px]"
          >
            {data.impression.solution.text}
          </motion.h3>
        </section>

        <motion.section
          className="sm:px-10"
          variants={accordionContainerVariants}
        >
          {data.impression.solution.accordéons.map((accordéon, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Accordéon
                title={accordéon.title}
                content={accordéon.content}
                className="w-[90%] md:w-full mx-auto py-"
                classContainerTitle="gap-3"
                classNameTitle="sm:text-lg md:text-2xl 2xl:text-[28px]"
                subtitle={accordéon.subtitle}
                index={index}
                lastIndex={data.impression.solution.accordéons.length - 1}
              />
            </motion.div>
          ))}
        </motion.section>
        {/* <motion.div variants={itemVariants}> */}
          <Btn
            href="/contact"
            className=" mt-24 py-3 px-5 rounded-full font-bold font-bigNoodle text-3xl tracking-wider border-2 hover:text-black hover:bg-white transition duration-300 hover:scale-110"
          >
            DEVIS GRATUIT
          </Btn>
        {/* </motion.div> */}
        <ScrollingText
          text="- laboratoire créatif substance graphique"
          className="mt-20"
        />

        <ScrollingText
          text="- le laboratoire créatif substance graphique"
          className=""
          direction="right"
          speed={450}
        />
      </motion.section>
    </section>
  );
}

export default TheSolution;
