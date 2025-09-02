
"use client";

import Image from "next/image";
import React from "react";
import data from "@/app/data/datas";
import { motion } from "framer-motion";

function BoostezVosScan() {
  return (
    <section
      style={{
        backgroundImage: "url('/images/QR/background boostez qr.webp')",
      }}
      aria-label="image de fond vague rouge"
      className="pb-28 pt-16 text-center flex flex-col gap-10 text-white parallaxe2"
    >
      <motion.h1
        className="text-5xl md:text-[70px] tracking-wider pb-20 text-center font-bigNoodle"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, delay: 0 }}
      >
        {data.qrCode.boostezVosScan.title}
      </motion.h1>
      <section className="flex flex-col gap-14 items-center justify-center md:gap-5 md:flex-row md:items-start lg:gap-10">
        {data.qrCode.boostezVosScan.images.map((img, index) => (
          <motion.section
            key={index}
            className="flex flex-col items-center justify-center gap-5"
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.7,
              delay: 0.2 + index * 0.18, // effet cascade horizontal
            }}
          >
            <figure
              className={`flex flex-col items-center justify-center gap-5 
                ${index === 1 || index === 3 ? "md:pt-10 lg:pt-10 " : ""} ${
                index === 2 && "md:pt-"
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={index === 1 || index === 3 ? 100 : 150}
                height={index === 1 || index === 3 ? 100 : 150}
                loading="lazy"
                quality={80}
                className={`${
                  index === 2
                    ? "md:w-[150px] md:h-[150px] md:hover:scale-125 duration-300 ease-in-out lg:size-[200px]"
                    : index === 0 || index === 4
                    ? "md:w-[100px] lg:w-[150px]"
                    : ""
                }`}
              />
            </figure>
          </motion.section>
        ))}
      </section>
    </section>
  );
}

export default BoostezVosScan;