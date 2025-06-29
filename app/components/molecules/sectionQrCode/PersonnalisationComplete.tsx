// import React from "react";
// import data from "@/app/data/datas";

// function PersonnalisationComplete() {
//   return (
//     <section
//       className="relative parallaxe2"
//       style={{ backgroundImage: "url('/images/QR/bg personalisation.webp')" }}
//     >
      
//       <section className="h-auto py-28 px-2 flex flex-col items-center justify-center gap-8 lg:gap-10 text-white text-center">
//         <hr
//           className={`w-[80%] md:w-[50vw] border-pink-300 border-[2px] 2xl:w-[35%]`}
//         />
//         <section className="space-y-2 text-center">
//           <h1 className="font-montserrat font-bold text-2xl sm:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl">
//             {data.qrCode.personnalisationComplete.title}
//           </h1>
//           <p className="font-montserrat font-semibold text-xl max-w-[500px] sm:max-w-[550px] mx-auto sm:text-2xl lg:text-2xl xl:text-4xl lg:max-w-[650px] xl:max-w-[865px] 2xl:text-5xl 2xl:max-w-[1100px]">
//             {data.qrCode.marketing.text}
//           </p>
//         </section>

//         <hr
//           className={`w-[80%] md:w-[50vw] border-pink-300 border-[2px] 2xl:w-[35%]`}
//         />
//       </section>
//     </section>
//   );
// }

// export default PersonnalisationComplete;




import React from "react";
import data from "@/app/data/datas";
import { motion } from "framer-motion";

function PersonnalisationComplete() {
  return (
    <section
      className="relative parallaxe2"
      style={{ backgroundImage: "url('/images/QR/bg personalisation.webp')" }}
    >
      <section className="h-auto py-28 px-2 flex flex-col items-center justify-center gap-8 lg:gap-10 text-white text-center">
        <hr
          className={`w-[80%] md:w-[50vw] border-pink-300 border-[2px] 2xl:w-[35%]`}
        />
        <section className="space-y-2 text-center">
          <motion.h1
            className="font-montserrat font-bold text-2xl sm:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0 }}
          >
            {data.qrCode.personnalisationComplete.title}
          </motion.h1>
          <motion.p
            className="font-montserrat font-semibold text-xl max-w-[500px] sm:max-w-[550px] mx-auto sm:text-2xl lg:text-2xl xl:text-4xl lg:max-w-[650px] xl:max-w-[865px] 2xl:text-5xl 2xl:max-w-[1100px]"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {data.qrCode.marketing.text}
          </motion.p>
        </section>
        <hr
          className={`w-[80%] md:w-[50vw] border-pink-300 border-[2px] 2xl:w-[35%]`}
        />
      </section>
    </section>
  );
}

export default PersonnalisationComplete;