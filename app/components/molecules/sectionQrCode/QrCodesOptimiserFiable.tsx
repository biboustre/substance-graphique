"use client";

import Image from "next/image";
import React from "react";
import datas from "../../../data/datas";
import { motion } from "framer-motion";

function QrCodesOptimiserFiable() {
  return (
    <section
      className="h-auto py-28 parallaxe2"
      style={{ backgroundImage: "url('/images/wave ok.webp')" }}
    >
      <section className="max-w- mx-auto flex flex-col items-center justify-center font-montserrat">
        <section className="flex flex-col gap-8">
          <motion.h1
            className="text-[25px] text-center text-white font-bold px-1 md:text-4xl 2xl:text-[50px]"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0 }}
          >
            {datas.qrCode.qrCodesOptimiserFiable.title}
          </motion.h1>
          <motion.h2
            className="text-center font-bold text-xl text-fuchsia-300 md:text-2xl"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {datas.qrCode.qrCodesOptimiserFiable.text}
          </motion.h2>
        </section>
        <motion.figure
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <Image
            src={datas.qrCode.qrCodesOptimiserFiable.src}
            alt="QR Codes hautement optimisés et fiables"
            width={1050}
            height={900}
            loading="lazy"
            quality={80}
          />
        </motion.figure>
      </section>
    </section>
  );
}

export default QrCodesOptimiserFiable;