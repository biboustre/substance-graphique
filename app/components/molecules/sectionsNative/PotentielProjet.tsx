import Image from "next/image";
import React, { useRef } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import useScrollAnimation from "@/app/hooks/use-Scroll-Animation";
// import ImageSection from "./sectionBannerNative/ImageSection";
import Link from "next/link";

interface PotentielProjetProps {
  text: string;
  href?: string;
  textLien?: string;
}

function PotentielProjet({ text, href, textLien }: PotentielProjetProps) {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: false });
  const isImgInView = useInView(imgRef, { once: false });

  const bgSrc = "/images/illustration paralax 2.webp";
  const bgSrc2 = "/images/illustration paralax3.webp";
  const imgSrc = "/images/illustration paralax 1.5.webp";

  React.useEffect(() => {
    if (isInView) {
      controls.start("animate");
    }
  }, [isInView, controls]);

  useScrollAnimation(sectionRef, controls);

  const variants = {
    initial: { opacity: 0, y: 500 },
    animate: { opacity: 1, y: 0 },
  };

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full xl:h-[100vh] overflow-hidden"
    >
      <motion.figure
        style={{ willChange: "transform" }}
        className="absolute inset-0 w-full h-full"
      >
        {bgSrc && (
          <motion.div
            initial={{ y: 100 }}
            animate={controls}
            style={{ willChange: "transform" }}
            transition={{ type: "spring", stiffness: 50, damping: 20 }}
            className="absolute inset-0"
          >
            <Image
              src={bgSrc}
              alt="Background Image"
              fill
              quality={100}
              loading="lazy"
              className="object-cover"
            />
          </motion.div>
        )}
        {bgSrc2 && (
          <Image
            src={bgSrc2}
            alt="Background Image"
            fill
            quality={80}
            loading="lazy"
            className="-z-10 object-left object-cover"
          />
        )}
      </motion.figure>
      <motion.section
        initial={{ y: 100 }}
        animate={controls}
        className="absolute inset-0 flex flex-col z-10 justify-center items-center gap-10 text-white w-full h-screen py-20 font-bold font-bigNoodle"
        style={{ willChange: "transform" }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
      >
        <h1 className="uppercase text-white text-5xl xl:text-[70px] tracking-wider max-w-[800px] text-center ">
          {text}
        </h1>
        {href && (
          <Link href={href} className="text-3xl tracking-widest">
            {textLien}
          </Link>
        )}
      </motion.section>
      <motion.figure
        ref={imgRef}
        initial="initial"
        animate={isImgInView ? "animate" : "initial"}
        variants={variants}
        className="absolute -bottom-5 w-full flex justify-center"
        transition={{ type: "spring", stiffness: 50, damping: 20, delay: 1.0 }} // Délai pour la dernière image
      >
        <Image src={imgSrc} alt="Image" width={1000} height={1000} />
      </motion.figure>
    </section>
  );
}

export default PotentielProjet;
