"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import CardsPortfolioEchantillion from "./CardsPortfolioEchantillion";
import data from "@/app/data/datas";

function PortfolioEchantillions() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-20% 0px" });

  return (
    <section
      ref={sectionRef}
      className="relative text-white py-32 parallaxe2 bg-black"
      // style={{
      //   backgroundImage: `url('${data.impression.aperçuProposition.bgSrc}')`,
      // }}
    >
      <motion.div
        initial={{ opacity: 0, y: 160 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <h1 className=" font-bigNoodle uppercase text-center  mb-24">
          <span className="text-5xl bg-gradient-to-r from-pink-600 via-pink-300 to-purple-600 bg-clip-text text-transparent md:text-6xl xl:text-7xl">
            Découvrez notre
          </span>{" "}
          <br />{" "}
          <span className="text-6xl md:text-7xl xl:text-8xl bg-gradient-to-r from-pink-600 via-pink-300 to-purple-600 bg-clip-text text-transparent">
            portfolio
          </span>
        </h1>
      </motion.div>

      <section className="relative grid grid-cols-1 gap-y-14 md:gap-y-36 px-4 py-20 md:px-10 lg:px-32 xl:px-48 max-w-[1500px] 2xl:max-w-[1900px] mx-auto">
        {data.echantillions.contentCards.map((card, index) => (
          <React.Fragment key={index}>
            <CardsPortfolioEchantillion
              src={card.src}
              alt={card.alt}
              title={card.title}
              text={card.text}
              href={card.href}
              number={card.number}
              index={index} 
            />
            <figcaption className="md:hidden mb-10">
              {card.title && (
                <h2 className="text-5xl font-bigNoodle">
                  {card.title}
                </h2>
              )}
            </figcaption>
          </React.Fragment>
        ))}
      </section>
    </section>
  );
}

export default PortfolioEchantillions;
