// import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import TextSection from "./NativeSectionText";
import ImageSection from "./ImageSection";
import useScrollAnimation from "@/app/hooks/use-Scroll-Animation";

interface SectionBannerNativeProps {
  bgSrc: string;
  imgSrc: string;
  title: string;
  subtitle: string;
  text: string;
  href?: string;
}

const SectionBannerNative: React.FC<SectionBannerNativeProps> = ({
  bgSrc,
  imgSrc,
  title,
  subtitle,
  text,
  href = "",
}) => {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);

  useScrollAnimation(sectionRef, controls);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const parallaxStyle = {
    backgroundPositionY: `${scrollY * -0.3}px`, // Ajustez le facteur de défilement pour un effet plus ou moins prononcé
  };

  return (
    <section
      ref={sectionRef}
      className="relative h-auto w-full pt-5 md:py-10 lg:pt-20 parallaxNative 2xl:pb-60"
      style={{ backgroundImage: `url(${bgSrc}) `, backgroundSize: 'cover', ...parallaxStyle }}
    >
      {/* <figure
      >
        {bgSrc && (
          <Image
            src={bgSrc}
            alt="Background Image"
            fill
            quality={80}
            loading="lazy"
            className="object-cover "
          />
        )}
      </figure> */}
      <motion.section
        initial={{ y: 100 }}
        animate={controls}
        className="flex flex-col-reverse justify-center items-center max-w-[1900px] mx-auto md:flex-row text-white sm:px-2 md:pl-10 xl:pl-0"
        style={{ willChange: "transform" }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
      >
        <TextSection
          title={title}
          subtitle={subtitle}
          text={text}
          href={href}
        />
        {imgSrc && <ImageSection imgSrc={imgSrc} altText="Image" />}
      </motion.section>
    </section>
  );
};

export default SectionBannerNative;

