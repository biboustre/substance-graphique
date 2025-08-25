"use client";

import React, { useEffect, useState } from "react";
import { useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import TitleMain from "../components/atoms/titles/TitleMain";

interface SlideUpRevealProps {
  className?: string;
  children: React.ReactNode;
  src?: string; // facultatif
  srcMobile?: string; // facultatif
  classNameMain?: string;
  alt?: string;
  classNameImg?: string;
  title?: string;
  style?: object;
}

const SlideUpReveal: React.FC<SlideUpRevealProps> = ({
  children,
  classNameImg,
  className,
  src,
  srcMobile,
  classNameMain,
  alt = "",
  title,
  style,
}) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 800);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (inView) {
      controls.start({ y: 0, opacity: 1 });
    }
  }, [inView, controls]);

  // Choix de l'image selon la version et ce qui est fourni
  let imageToShow: string | undefined;
  if (isMobile && srcMobile) {
    imageToShow = srcMobile;
  } else if (src) {
    imageToShow = src;
  }

  return (
    <section
      ref={ref}
      className={`relative h-auto -z-90 ${className}`}
      style={style}
    >
      <figure>
        {imageToShow && (
          <Image
            src={imageToShow}
            alt={alt}
            fill
            quality={80}
            loading="lazy"
            className={`object-cover ${classNameImg}`}
          />
        )}
      </figure>

      {title && <TitleMain title={title} />}
      <section className={`${classNameMain}`}>
        {children}
      </section>
    </section>
  );
};

export default SlideUpReveal;