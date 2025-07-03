// "use client";

// import Accordéon from "@/app/features/Accordéon";
// import React from "react";
// import data from "@/app/data/datas";
// import SlideUpReveal from "@/app/features/SlideUpReveal";
// // import Image from "next/image";

// function QuestionQrCode() {
//   return (
//     <section
//       className=" h-auto relative text-white parallaxe2 pl-3 md:pl-0"
//       style={{ backgroundImage: "url('/images/wave ok.webp')" }}
//     >
//       {/* <Image
//         src="/images/wave ok.webp"
//         alt="Background Image"
//         style={{ objectFit: "cover" }}
//         fill
//         quality={80}
//         loading="lazy"
//         className=""
//       /> */}
//       <SlideUpReveal className="sm:w-[90%] lg:w-[70%] max-w-[1500px] mx-auto py-36">
//         {data.qrCode.questionQrCode.accordéons.map((question, index) => (
//           <Accordéon
//             key={index}
//             title={question.title}
//             subtitle={question.subtitle}
//             content={question.content}
//             classContainerTitle="gap-0 "
//             classSubtitle="max-w-[800px]"
//             classNameTitle="text-[22px] md:text-3xl 2xl:text-3xl"
//             index={index}
//             lastIndex={data.qrCode.questionQrCode.accordéons.length - 1}
//           />
//         ))}
//       </SlideUpReveal>
//     </section>
//   );
// }

// export default QuestionQrCode;




"use client";

import Accordéon from "@/app/features/Accordéon";
import React from "react";
import data from "@/app/data/datas";
import { motion } from "framer-motion";

function QuestionQrCode() {
  return (
    <section
      className="h-auto relative text-white parallaxe2 pl-3 md:pl-0"
      style={{ backgroundImage: "url('/images/wave ok.webp')" }}
    >
      <section className="sm:w-[90%] lg:w-[70%] max-w-[1500px] mx-auto py-36">
        {data.qrCode.questionQrCode.accordéons.map((question, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: index * 0.15 }}
          >
            <Accordéon
              title={question.title}
              subtitle={question.subtitle}
              content={question.content}
              classContainerTitle="gap-0 "
              classSubtitle="max-w-[800px]"
              classNameTitle="text-[22px] md:text-3xl 2xl:text-3xl"
              // index={index}
              // lastIndex={data.qrCode.questionQrCode.accordéons.length - 1}
            />
          </motion.div>
        ))}
      </section>
    </section>
  );
}

export default QuestionQrCode;