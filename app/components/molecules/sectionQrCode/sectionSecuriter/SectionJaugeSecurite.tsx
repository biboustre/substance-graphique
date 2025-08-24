// import Image from "next/image";
// import datas from "../../../../data/datas";
// import JaugeSecurite from "@/app/components/atoms/JaugeSecurite";
// import SlideUpReveal from "@/app/features/SlideUpReveal";

// function SectionJaugeSecurite() {
  
//   return (
//     <section className="relative z-10 lg:py- parallaxe2">
//       {/* <figure>
//         <Image
//           src={datas.qrCode.securitéScanQr.jaugeSecurite.bgSrc}
//           alt="jauge securite"
//           fill
//           style={{ objectFit: "cover" }}
//           loading="lazy"
//           quality={80}
//           className="-z-10"
//         />
//       </figure> */}
//       <SlideUpReveal>
//         <section className="flex flex-col items-center gap-20 py-40  lg:flex-row lg:justify-start max-w-[1700px] mx-auto lg:relative">
//           <figure className="lg:h-full lg:w-[60vw] 2xl:w-2/3">
//             <Image
//               src={datas.qrCode.securitéScanQr.jaugeSecurite.imgSrc}
//               alt="jauge securite"
//               width={700}
//               height={700}
//               quality={80}
//               loading="lazy"
//               className="lg:h-full lg:w-full"
//             />
//           </figure>
//           <section className="flex flex-col items-center gap-10 w-full lg:w-auto lg:items-end lg:absolute lg:right-0">
//             {datas.qrCode.securitéScanQr.jaugeSecurite.categorieSecurité.map(
//               (jauge, index) => (
//                 <JaugeSecurite
//                   text={jauge.title}
//                   pourcentage={jauge.pourcentage}
//                   key={index}
//                   index={index}
//                   pourcentageNum={parseInt(jauge.pourcentage)}
                  
//                   className={`${index % 2 === 0 ? "lg:mr-64" : "lg:mr-20"} ${
//                     index !== 5 ? "lg:w-[350px]" : "lg:w-auto"
//                   }`}
//                 />
//               )
//             )}
//           </section>
//         </section>
//       </SlideUpReveal>
//     </section>
//   );
// }

// export default SectionJaugeSecurite;






import Image from "next/image";
import datas from "../../../../data/datas";
import JaugeSecurite from "@/app/components/atoms/JaugeSecuriteQrCode";
import { motion } from "framer-motion";

function SectionJaugeSecurite() {
  return (
    <section className="relative z-10 lg:py- parallaxe2">
      {/* <figure>
        <Image
          src={datas.qrCode.securitéScanQr.jaugeSecurite.bgSrc}
          alt="jauge securite"
          fill
          style={{ objectFit: "cover" }}
          loading="lazy"
          quality={80}
          className="-z-10"
        />
      </figure> */}
      <motion.section
        className="flex flex-col items-center gap-20 py-40  lg:flex-row lg:justify-start max-w-[1700px] mx-auto lg:relative"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, delay: 0 }}
      >
        <motion.figure
          className="lg:h-full lg:w-[60vw] 2xl:w-2/3 flex justify-end lg:pr-20"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <Image
            src={datas.qrCode.securitéScanQr.jaugeSecurite.imgSrc}
            alt="jauge securite"
            width={700}
            height={700}
            quality={80}
            loading="lazy"
            className=" lg:h-[450px] lg:w-[580px]"
          />
        </motion.figure>
        <motion.section
          className="flex flex-col items-center gap-10 w-full lg:w-auto lg:items-end lg:absolute lg:right-0"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          {datas.qrCode.securitéScanQr.jaugeSecurite.categorieSecurité.map(
            (jauge, index) => (
              <JaugeSecurite
                text={jauge.title}
                pourcentage={jauge.pourcentage}
                key={index}
                index={index}
                pourcentageNum={parseInt(jauge.pourcentage)}
                className={`${index % 2 === 0 ? "lg:mr-64" : "lg:mr-20"} ${
                  index !== 5 ? "lg:w-[350px]" : "lg:w-auto"
                }`}
              />
            )
          )}
        </motion.section>
      </motion.section>
    </section>
  );
}

export default SectionJaugeSecurite;