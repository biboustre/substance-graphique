"use client";

import React, { useRef } from "react";
import BannerMain from "../components/molecules/banner/BannerMain";
import dataTextes from "../data/datas";
import FormContact from "../components/organisms/FormContact";
import ScrollingText from "../features/ScrollingText";
import { motion, useInView } from "framer-motion";

function Contact() {
  const { title, bgSrc, bgSrcMobile } = dataTextes.contact.banner;

  // Ref et animation pour ScrollingText
  const scrollingRef = useRef<HTMLDivElement>(null);
  const inViewScrolling = useInView(scrollingRef, {
    once: true,
    margin: "-20% 0px",
  });

  return (
    <>
      <BannerMain
        title={title}
        bgSrc={bgSrc}
        bgSrcMobile={bgSrcMobile || undefined}
        classNameDescription=""
        classNameTitle="md:text-9xl"
        textDefilant="contact"
      />
      <FormContact />
      <motion.div
        ref={scrollingRef}
        initial={{ opacity: 0, y: 180 }}
        animate={inViewScrolling ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <ScrollingText
          text="- le laboratoire créatif substance graphique"
          className="bg-black"
        />
      </motion.div>
    </>
  );
}

export default Contact;
