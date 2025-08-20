"use client";

import React, { useEffect, useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import Image from "next/image";
import useScrollAnimation from "@/app/hooks/use-Scroll-Animation";
import Btn from "@/app/components/atoms/buttons/Btn";
import TitleMain from "@/app/components/atoms/titles/TitleMain";
import { useInView } from "react-intersection-observer";
import SubtitleMain from "../../atoms/SubtitleMain";

const ComportementSubstance: React.FC = () => {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const texts = ["analyse", "think", "create", "result", "finish"];
  // const [isMobile, setIsMobile] = useState(false);
  const { ref, inView } = useInView({ triggerOnce: true });

  useScrollAnimation(sectionRef, controls);
  useEffect(() => {
    if (inView) {
      controls.start({ y: 0, opacity: 1 });
    }
  }, [inView, controls]);

  return (
    <section
      className="relative h-auto overflow-hidden parallaxe2"
      ref={sectionRef}
      style={{
        backgroundImage: 'url("/images/native/bg-comportement-substance.webp")',
      }}
    >
      <section className="flex flex-col items-center z-10 gap-36 md:gap-0 py-20 2xl:py-32">
        <section className="text-white flex flex-col gap-4">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            <TitleMain
              title="comportement de la substance"
              className="lg:text-7xl"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.18 }}
          >
            <SubtitleMain
              className="text-center text-[25px] md:tracking-wider lg:text-2xl font-montserrat font-bold"
              subtitle="Du concept à la création, nous maîtrisons la formule"
            />
          </motion.div>
        </section>
        <motion.figure
          className="flex flex-col items-center h-auto relative"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.32 }}
        >
          <Image
            src="/images/native/comportement-substance-mobile.webp"
            alt="Background Image Mobile"
            height={500}
            width={400}
            quality={80}
            loading="lazy"
            className="z-0 size-auto md:hidden"
          />
          <Image
            src="/images/native/img-comportement-substance.webp"
            alt="image"
            height={900}
            width={900}
            quality={80}
            loading="lazy"
            className="z-0 size-auto hidden md:flex"
          />
          <motion.figcaption
            ref={ref}
            className="absolute bottom-5 md:bottom-12 w-full sm:flex text-white justify-between text-center md:gap-20 mt-4 md:mr-12 text-2xl px-14 uppercase tracking-widest font-bigNoodle"
          >
            {texts.map((text, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1, delay: index * 0.2 }}
                className="hidden md:flex"
              >
                {text}
              </motion.p>
            ))}
          </motion.figcaption>
        </motion.figure>
        <Btn
          href="/processus"
          className="text-white border-2 rounded-full py-2 px-5 tracking-wider text-xl font-bold font-montserrat"
        >
          Le processus
        </Btn>
      </section>
    </section>
  );
};

export default ComportementSubstance;
