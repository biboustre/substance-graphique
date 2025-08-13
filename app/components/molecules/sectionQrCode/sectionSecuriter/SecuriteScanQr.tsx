// "use client";

// import React from "react";
// import datas from "../../../../data/datas";
// import Image from "next/image";
// import SectionJaugeSecurite from "./SectionJaugeSecurite";
// import SlideUpReveal from "@/app/features/SlideUpReveal";

// function SecuriteScanQr() {
//   return (
//     <section
//       className="text-white parallaxe2"
//       style={{ backgroundImage: 'url("/images/wave ok.webp")' }}
//     >
//       <SlideUpReveal className="pt-20 px-3">
//         <h1 className="text-[25px] font-bold md:text-4xl font-montserrat text-center max-w-[1000px] mx-auto 2xl:text-[50px] 2xl:max-w-[1400px]">
//           {datas.qrCode.securitéScanQr.title}
//         </h1>
//         <section className="flex flex-col items-center gap-20 pt-20 md:flex-row md:justify-center md:px-10 max-w-[1700px] mx-auto">
//           <p className="sm:text-xl md:w-1/2 text-center md:text-start lg:text-2xl font-montserrat">
//             {datas.qrCode.securitéScanQr.text}
//           </p>
//           <section className="md:w:1/2">
//             <figure>
//               <Image
//                 src={datas.qrCode.securitéScanQr.srcCertified}
//                 alt={datas.qrCode.securitéScanQr.altCertified}
//                 width={450}
//                 height={450}
//                 quality={80}
//                 loading="lazy"
//               />
//             </figure>
//           </section>
//         </section>
//         <section className="flex justify-center pt-20">
//           <figure>
//             <Image
//               src={datas.qrCode.securitéScanQr.imgLabelSrc}
//               alt={datas.qrCode.securitéScanQr.altLabel}
//               width={650}
//               height={650}
//               quality={80}
//               loading="lazy"
//             />
//           </figure>
//         </section>
//       </SlideUpReveal>
//       <SectionJaugeSecurite />
//     </section>
//   );
// }

// export default SecuriteScanQr;





"use client";

import React from "react";
import datas from "../../../../data/datas";
import Image from "next/image";
import SectionJaugeSecurite from "./SectionJaugeSecurite";
import { motion } from "framer-motion";

function SecuriteScanQr() {
  return (
    <section
      className="text-white parallaxe2"
      style={{ backgroundImage: 'url("/images/wave ok.webp")' }}
    >
      <section className="pt-20 px-3">
        <motion.h1
          className="text-3xl font-bold md:text-4xl font-montserrat text-center max-w-[1000px] mx-auto 2xl:text-[50px] 2xl:max-w-[1400px]"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0 }}
        >
          {/* {datas.qrCode.securitéScanQr.title} */}
          Votre tranquilité d&apos;esprit est notre priorité. <br />Vos scans sont en sécurité avec nous.
        </motion.h1>
        <motion.section
          className="flex flex-col items-center gap-20 pt-20 md:flex-row md:justify-center md:px-10 max-w-[1700px] mx-auto"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <p className="sm:text-xl md:w-1/2 text-center md:text-start lg:text-2xl font-montserrat">
            {datas.qrCode.securitéScanQr.text}
          </p>
          <section className="md:w:1/2">
            <figure>
              <Image
                src={datas.qrCode.securitéScanQr.srcCertified}
                alt={datas.qrCode.securitéScanQr.altCertified}
                width={450}
                height={450}
                quality={80}
                loading="lazy"
              />
            </figure>
          </section>
        </motion.section>
        <motion.section
          className="flex justify-center pt-20"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <figure>
            <Image
              src={datas.qrCode.securitéScanQr.imgLabelSrc}
              alt={datas.qrCode.securitéScanQr.altLabel}
              width={650}
              height={650}
              quality={80}
              loading="lazy"
            />
          </figure>
        </motion.section>
      </section>
      <SectionJaugeSecurite />
    </section>
  );
}

export default SecuriteScanQr;