
// "use client";

// import Image from "next/image";
// import React, {  } from "react";
// import datas from "../../../data/datas";

// function SolutionQrCodes() {




//   return (
//     <section
//       style={{ backgroundImage: "url('/images/QR/back offres.webp')" }}
//       className="py-20 text-white parallaxe2 h-auto relative"
//     >
//       <section
//         className="flex flex-col items-center justify-center gap-2 px-3 md:px-0"
//       >
//         <hr className="w-1/2 h-1" />
//         <h1 className="text-3xl font-bold text-center pt-10 md:text-4xl font-montserrat 2xl:text-[50px]">
//           {datas.qrCode.solutionCompleteQrCode.title}
//         </h1>
//         <p className="text-center px-2 font-bold text-xl font-montserrat pt-5 pb-10 md:text-2xl sm:pt-0 sm:w-[630px]">
//           {datas.qrCode.solutionCompleteQrCode.text}
//         </p>
//         <hr className="w-1/2 h-1" />
//       </section>

//       <section
//         className="pt-24 flex flex-col items-center justify-center"
//       >
//         <h2 className="text-[70px] font-bigNoodle">
//           {datas.qrCode.solutionCompleteQrCode.subtitle}
//         </h2>
//         <section className="flex flex-col items-center justify-center md:flex-row">
//           {datas.qrCode.solutionCompleteQrCode.images.map((img, index) => (
//             <figure key={index}>
//               <Image
//                 src={img.src}
//                 alt={img.alt}
//                 width={img.size.width}
//                 height={img.size.height}
//                 quality={80}
//                 loading="lazy"
//                 className="hover:scale-125 duration-300 ease-in-out"
//               />
//             </figure>
//           ))}
//         </section>
//       </section>
//     </section>
//   );
// }

// export default SolutionQrCodes;




"use client";

import Image from "next/image";
import React from "react";
import datas from "../../../data/datas";
import { motion } from "framer-motion";

function SolutionQrCodes() {
  return (
    <section
      style={{ backgroundImage: "url('/images/QR/back offres.webp')" }}
      className="py-20 text-white parallaxe2 h-auto relative"
    >
      <section className="flex flex-col items-center justify-center gap-2 px-3 md:px-0">
        <motion.hr
          className="w-1/2 h-1"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0 }}
        />
        <motion.h1
          className="text-3xl font-bold text-center pt-10 md:text-4xl font-montserrat 2xl:text-[50px]"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          {datas.qrCode.solutionCompleteQrCode.title}
        </motion.h1>
        <motion.p
          className="text-center px-2 font-bold text-xl font-montserrat pt-5 pb-10 md:text-2xl sm:pt-0 sm:w-[630px]"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {datas.qrCode.solutionCompleteQrCode.text}
        </motion.p>
        <motion.hr
          className="w-1/2 h-1"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        />
      </section>

      <section className="pt-24 flex flex-col items-center justify-center">
        <motion.h2
          className="text-[70px] font-bigNoodle"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          {datas.qrCode.solutionCompleteQrCode.subtitle}
        </motion.h2>
        <section className="flex flex-col items-center justify-center md:flex-row">
          {datas.qrCode.solutionCompleteQrCode.images.map((img, index) => (
            <motion.figure
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.5 + index * 0.18 }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.size.width}
                height={img.size.height}
                quality={80}
                loading="lazy"
                className="hover:scale-125 duration-300 ease-in-out"
              />
            </motion.figure>
          ))}
        </section>
      </section>
    </section>
  );
}

export default SolutionQrCodes;