// "use client";

// import Image from "next/image";
// import React from "react";
// import datas from "@/app/data/datas";
// import SlideUpReveal from "@/app/features/SlideUpReveal";

// function PersonnalisezCorpsInterieurQr() {
//   return (
//     <SlideUpReveal
//       className="py-20 md:px-5 md:py-36 parallaxe2"
//       style={{ backgroundImage: "url('/images/wave ok.webp')" }}
//     >
//       <h1 className="text-[25px]  pb-20 font-bold md:text-4xl 2xl:text-[50px] text-white text-center font-montserrat">
//         {datas.qrCode.personnalisezQrCodes.title}
//       </h1>
//       <section className="flex flex-col items-center justify-center gap-2 md:gap-5 md:flex-row md:flex-row ">
//         {datas.qrCode.personnalisezQrCodes.images.map((image, index) => (
//           <figure key={index} className="relative hover:scale-125 duration-300 ease-in-out">
//             <Image
//               src={image.src}
//               alt={image.alt}
//               width={image.size.width}
//               height={image.size.height}
//               quality={80}
//               loading="lazy"
//               className="block md:hidden"
//             />
//             <Image
//               src={image.src}
//               alt={image.alt}
//               width={image.desktopSize.width}
//               height={image.desktopSize.height}
//               quality={80}
//               loading="lazy"
//               className="hidden md:block"
//             />
//           </figure>
//         ))}
//       </section>
//     </SlideUpReveal>
//   );
// }

// export default PersonnalisezCorpsInterieurQr;




"use client";

import Image from "next/image";
import React from "react";
import datas from "@/app/data/datas";
import { motion } from "framer-motion";

function PersonnalisezCorpsInterieurQr() {
  return (
    <section
      className="py-20 md:px-5 md:py-36 parallaxe2"
      style={{ backgroundImage: "url('/images/wave-ok.webp')" }}
    >
      <motion.h1
        className="text-3xl pb-20 font-bold md:text-4xl 2xl:text-[50px] text-white text-center font-montserrat"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, delay: 0 }}
      >
        {datas.qrCode.personnalisezQrCodes.title}
      </motion.h1>
      <motion.section
        className="flex flex-col items-center justify-center gap-2 md:gap-10 md:flex-row"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        {datas.qrCode.personnalisezQrCodes.images.map((image, index) => (
          <figure key={index} className={`relative hover:scale-125 duration-300 ease-in-out ${index === 0 || index === 4 ? "hidden md:block" : ""}`}>
            <Image
              src={image.src}
              alt={image.alt}
              width={image.size.width}
              height={image.size.height}
              quality={80}
              loading="lazy"
              className="block md:hidden"
            />
            <Image
              src={image.src}
              alt={image.alt}
              width={image.desktopSize.width}
              height={image.desktopSize.height}
              quality={80}
              loading="lazy"
              className={`hidden md:block ${index === 0 ? "md:mb-8 xl:mb-14" : ""}`}
            />
          </figure>
        ))}
      </motion.section>
    </section>
  );
}

export default PersonnalisezCorpsInterieurQr;