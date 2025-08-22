// "use client";

// import Image from "next/image";
// import React from "react";
// import data from "@/app/data/datas";
// import SlideUpReveal from "@/app/features/SlideUpReveal";

// function CreezQrCodeEtLogo() {
//   return (
//     <SlideUpReveal className="parallaxe2" style={{ backgroundImage: "url('/images/wave ok.webp')" }}>
//       <section className="py-28 text-white max-w-[1540px] mx-auto font-montserrat">
//         <h1 className="text-3xl text-center font-bold md:text-4xl 2xl:text-[50px]">
//           {data.qrCode.creezQrCodeEtLogo.title}
//         </h1>
//         <section className="flex flex-col items-center gap-20 px-3 md:gap-0 md:flex-row md:justify-center md:items-start mt-20 sm:mt-10 lg:mt-20 md:px-2 lg:px-6 xl:px-20 ">
//           <p className="text-[15px] text-center md:text-start md:w-1/2 lg:text-xl md:border-t-2 md:pt-10 lg:pt-16 max-w-[500px]">
//             {data.qrCode.creezQrCodeEtLogo.text}
//           </p>
//           <figure className="md:w-1/2 md:pl-20">
//             <Image
//               src={data.qrCode.creezQrCodeEtLogo.imgSrc}
//               alt="QR code avec logo"
//               width={400}
//               height={400}
//               quality={80}
//               loading="lazy"
//               className=""
//             />
//           </figure>
//         </section>
//       </section>
//     </SlideUpReveal>
//   );
// }

// export default CreezQrCodeEtLogo;



"use client";

import Image from "next/image";
import React from "react";
import data from "@/app/data/datas";
import { motion } from "framer-motion";

function CreezQrCodeEtLogo() {
  return (
    <section
      className="parallaxe2"
      style={{ backgroundImage: "url('/images/wave-ok.webp')" }}
    >
      <section className="py-28 text-white max-w-[1540px] mx-auto font-montserrat">
        <motion.h1
          className="text-3xl text-center font-bold md:text-4xl 2xl:text-[50px]"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0 }}
        >
          {data.qrCode.creezQrCodeEtLogo.title}
        </motion.h1>
        <section className="flex flex-col items-center gap-20 px-3 md:gap-0 md:flex-row md:justify-center md:items-start mt-20 sm:mt-10 lg:mt-20 md:px-2 lg:px-6 xl:px-20 ">
          <motion.p
            className="text-[15px] text-center md:text-start md:w-1/2 lg:text-xl md:border-t-2 md:pt-10 lg:pt-16 max-w-[500px]"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {data.qrCode.creezQrCodeEtLogo.text}
          </motion.p>
          <motion.figure
            className="md:w-1/2 md:pl-20"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <Image
              src={data.qrCode.creezQrCodeEtLogo.imgSrc}
              alt="QR code avec logo"
              width={400}
              height={400}
              quality={80}
              loading="lazy"
            />
          </motion.figure>
        </section>
      </section>
    </section>
  );
}

export default CreezQrCodeEtLogo;