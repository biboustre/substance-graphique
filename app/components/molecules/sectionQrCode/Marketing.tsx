import React from "react";
import data from "@/app/data/datas";
import { motion } from "framer-motion";

function Marketing() {
  return (
    <section
      className="relative parallaxe2"
      style={{
        backgroundImage: "url('/images/native/bg-comportement-substance.webp')",
      }}
    >
      <section className="h-auto py-28 px-2 flex flex-col items-center justify-center gap-8 lg:gap-10 text-white text-center">
        <hr className={`w-[80%] md:w-[50vw] border-pink-400 border-[2px] 2xl:w-[35%]`} />
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-2 text-center"
        >
          <motion.h1
            className="font-montserrat font-bold text-2xl sm:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl"
            variants={{
              hidden: { opacity: 0, y: 80 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay: 0 } },
            }}
          >
            {data.qrCode.marketing.title}
          </motion.h1>
          <motion.p
            className="font-montserrat font-semibold text-xl max-w-[500px] sm:max-w-[550px] mx-auto sm:text-2xl lg:text-2xl xl:text-4xl lg:max-w-[650px] xl:max-w-[865px] 2xl:text-5xl 2xl:max-w-[1100px]"
            variants={{
              hidden: { opacity: 0, y: 80 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.5 } },
            }}
          >
            {data.qrCode.marketing.text}
          </motion.p>
        </motion.section>
        <hr className={`w-[80%] md:w-[50vw] border-pink-400 border-[2px] 2xl:w-[35%]`} />
      </section>
    </section>
  );
}

export default Marketing;