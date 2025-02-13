import React, { useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import Image from "next/image";
import useScrollAnimation from "@/app/hooks/use-Scroll-Animation";
import Btn from "@/app/components/atoms/buttons/Btn";
import TitleMain from "@/app/components/atoms/TitleMain";

const ComportementSubstance: React.FC = () => {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const texts = ["analyse", "think", "create", "result", "finish"];

  useScrollAnimation(sectionRef, controls);

  return (
    <section
      className=" relative h-[1500px] md:h-[80vh] overflow-hidden"
      ref={sectionRef}
    >
      <motion.div className="size-full" style={{ willChange: "transform" }}>
        <Image
          src="/images/native/bg-comportement-substance.webp"
          alt="Background Image Desktop"
          layout="fill"
          objectFit="cover"
          quality={80}
          loading="lazy"
          className=""
        />
      </motion.div>
      <motion.section
        initial={{ y: 100 }} // Initialiser la position en bas
        animate={controls}
        style={{ willChange: "transform" }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
        className="absolute inset-0 w-full h-full flex flex-col items-center z-10 gap-36 md:gap-0"
      >
        <section className="text-white flex flex-col gap-4 pt-20 md:pt-10">
          <TitleMain title="comportement de la substance" />
          <h2 className="text-center text-xl font-bold">
            Du concept à la création, nous maîtrisons la formule
          </h2>
        </section>
        <figure className="flex flex-col items-center h-auto relative">
          {/* Image pour mobile */}
          <Image
            src="/images/native/comportement-substance-mobile.webp"
            alt="Background Image Mobile"
            height={500}
            width={400}
            quality={80}
            loading="lazy"
            className="block sm:hidden z-0"
          />
          {/* Image desktop */}
          <Image
            src="/images/native/img-comportement-substance.webp"
            alt="image"
            height={900}
            width={900}
            quality={80}
            loading="lazy"
            className="hidden sm:block z-0"
          />
          <motion.figcaption
            initial={{ y: 200 }}
            animate={controls}
            style={{ willChange: "transform" }}
            transition={{ type: "spring", stiffness: 50, damping: 20 }}
            className="hidden absolute bottom-5 md:bottom-14 w-full sm:flex text-white justify-between text-center md:gap-20 mt-4 md:mr-12 text-2xl px-14 uppercase tracking-widest font-bigNoodle"
          >
            {texts.map((text, index) => (
              <p key={index}>{text}</p>
            ))}
          </motion.figcaption>
        </figure>
        <Btn
          href="/contact"
          className="text-white border-2 rounded-full py-2 px-5 tracking-wider text-xl font-bold"
        >
          Le processus
        </Btn>
      </motion.section>
    </section>
  );
};

export default ComportementSubstance;
