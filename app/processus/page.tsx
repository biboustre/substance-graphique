'use client';

import React from "react";
import BannerMain from "../components/molecules/banner/BannerMain";
import datas from "../data/datas";
import NosEchanges from "../components/molecules/sectionProcessus/NosEchanges";
import EchantillonsPortfolio from "../components/molecules/sectionProcessus/EchantillonsPortfolio";
import { LiberezPotentielProjet } from "../components/molecules/sectionQrCode";
import { motion } from "framer-motion";

function processus() {
  return (
    <>
      <BannerMain
        title={datas.processus.banner.title}
        bgSrc={datas.processus.banner.bgSrc}
        bgSrcMobile={datas.processus.banner.bgSrcMobile}
        classNameDescription="md:items-start md:pl-20"
        textDefilant="processus"
      />
      <NosEchanges />
      {/* <SectionCitation
        text={datas.processus.citation.text}
        // src={datas.processus.citation.src}
        classNameText="md:text-4xl  py-10 max-w-[750px] font-semibold"
        style={{ backgroundImage: `url(${datas.processus.citation.src})` }}
      /> */}
      <section
        className="relative parallaxe2"
        style={{ backgroundImage: `url(${datas.processus.citation.src})` }}
      >
        <motion.section
          className="h-auto py-28 px-2 flex flex-col items-center justify-center gap-6 lg:gap-9 text-white text-center"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <motion.hr
            className="w-[80%] md:w-[50vw] border-pink-300 border-[2px] 2xl:w-[35%]"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          />
          <motion.section
            className="space-y-2 text-center"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p className="font-montserrat font-semibold text-2xl max-w-[500px] sm:max-w-[550px] mx-auto sm:text-3xl lg:text-4xl xl:text-5xl lg:max-w-[650px] xl:max-w-[850px] 2xl:text-6xl 2xl:max-w-[1100px]">
              {datas.processus.citation.text}
            </p>
          </motion.section>
          <motion.hr
            className="w-[80%] md:w-[50vw] border-pink-300 border-[2px] 2xl:w-[35%]"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          />
        </motion.section>
      </section>
      <LiberezPotentielProjet bgSrc={datas.processus.liberezPotentiel.bgSrc} />
      <EchantillonsPortfolio />
    </>
  );
}

export default processus;