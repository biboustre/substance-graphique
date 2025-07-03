"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import dataTextes from "../../../../data/datas";
import CardInfoQR from "./CardInfoQR";

const variants = {
  hidden: { opacity: 0, y: 120 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const SectionCardInfoQR: React.FC = () => {
  return (
    <section
      className="h-auto relative py-28 parallaxe2 "
      style={{ backgroundImage: "url('/images/wave ok.webp')" }}
    >
      <Image
        src={dataTextes.qrCode.sectionCardInfoQR.imgSrc}
        alt={dataTextes.qrCode.sectionCardInfoQR.imgSrc}
        width={380}
        height={380}
        loading="lazy"
        className="absolute inset-0 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-60 xl:opacity-100"
      />
      <section
        className="relative flex flex-col justify-center items-center gap-y-14 lg:flex-row sm:gap-x-0 lg:gap-x-[500px] flex-wrap w-full max-w-[1400px] mx-auto lg:px-"
      >
        {dataTextes.qrCode.sectionCardInfoQR.cards.map((card, index) => (
          <motion.div
            key={index}
            variants={variants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col items-center justify-center"
          >
            <CardInfoQR
              iconSrc={card.iconSrc}
              altIconSrc={card.altIcon}
              title={card.title}
              text={card.text}
              className={`${
                index === 1 ? "mb-60" : index === 2 ? "mt-60" : ""
              } lg:mb-0 lg:mt-0`}
            />
          </motion.div>
        ))}
      </section>
    </section>
  );
};

export default SectionCardInfoQR;