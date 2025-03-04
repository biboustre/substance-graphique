import React from "react";
import useScrollAnimation from "@/app/hooks/use-Scroll-Animation";
import { motion, useAnimation } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

interface SlideUpRevealProps {
  className?: string;
  children: React.ReactNode;
  src?: string;
  classNameMain?: string;
  alt?: string;
  classNameImg?: string;
}

const SlideUpReveal: React.FC<SlideUpRevealProps> = ({
  children,
  classNameImg,
  className,
  src,
  classNameMain,
  alt = "",
}) => {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useScrollAnimation(sectionRef, controls);

  return (
    <section ref={sectionRef} className={`relative h-auto px-2 ${className}`}>
      <figure>
        {src && (
          <Image
            src={src}
            alt={alt}
            fill
            style={{ objectFit: "cover" }}
            quality={80}
            loading="lazy"
            className={classNameImg}
          />
        )}
      </figure>
      <motion.section
        initial={{ y: 100 }}
        animate={controls}
        style={{ willChange: "transform" }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
        className={`${classNameMain}`}
      >
        {children}
      </motion.section>
    </section>
  );
};

export default SlideUpReveal;
