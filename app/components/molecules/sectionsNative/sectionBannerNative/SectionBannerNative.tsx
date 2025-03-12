import React, { useEffect, useRef, useState } from "react";
import { useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import TextSectionNative from "./TextSectionsNative";
import ImageSection from "./ImageSection";
import useScrollAnimation from "@/app/hooks/use-Scroll-Animation";

interface SectionBannerNativeProps {
  bgSrcDesktop: string;
  bgSrcMobile: string;
  imgSrc: string;
  title: string;
  subtitle: string;
  text: string;
  href?: string;
}

const SectionBannerNative: React.FC<SectionBannerNativeProps> = ({
  bgSrcDesktop,
  bgSrcMobile,
  imgSrc,
  title,
  subtitle,
  text,
  href = "",
}) => {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);
  const [bgSrc, setBgSrc] = useState(bgSrcDesktop);
  const { ref, inView } = useInView({ triggerOnce: true });

  useScrollAnimation(sectionRef, controls);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setBgSrc(bgSrcMobile);
      } else {
        setBgSrc(bgSrcDesktop);
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    handleResize();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [bgSrcDesktop, bgSrcMobile]);

  useEffect(() => {
    if (inView) {
      controls.start({ y: 1000, opacity: 1 });
    }
  }, [inView, controls]);

  const parallaxStyle = {
    // backgroundPositionY: `${scrollY * -0.1}px`,
    backgroundAttachment: "fixed",
    // backgroundRepeat: "no-repeat",
    // backgroundSize: " 185% 170%",
    backgroundSize: "cover",

    // backgroundPosition: "bottom left",

  };

  return (
    <section
      ref={sectionRef}
      className="relative h-auto pt-5 md:py-10 lg:pt-20 2xl:pb-60 "
      style={{
        backgroundImage: `url(${bgSrc})`,
        ...parallaxStyle,
      }}
    >
      <section className="flex flex-col-reverse justify-center items-center max-w-[1900px] mx-auto md:flex-row text-white sm:px-2 md:pl-10 xl:pl-0">
        <TextSectionNative
          title={title}
          subtitle={subtitle}
          text={text}
          href={href}
        />
        {imgSrc && <ImageSection imgSrc={imgSrc} altText="Image" />}
      </section>
    </section>

    // <section
    //   ref={sectionRef}
    //   className="relative h-auto pt-5 md:py-10 lg:pt-20  2xl:pb-60 bg-size-custom"
    //   style={{
    //     backgroundImage: `url(${bgSrc})`,
    //     ...parallaxStyle,
    //   }}
    // >
    //   <motion.section
    //     ref={ref}
    //     initial={{ y: 100, opacity: 0 }}
    //     animate={controls}
    //     className="flex flex-col-reverse justify-center items-center max-w-[1900px] mx-auto md:flex-row text-white sm:px-2 md:pl-10 xl:pl-0"
    //     style={{ willChange: "transform" }}
    //     transition={{ type: "spring", stiffness: 50, damping: 20 }}
    //   >
    //     <TextSection
    //       title={title}
    //       subtitle={subtitle}
    //       text={text}
    //       href={href}
    //     />
    //     {imgSrc && <ImageSection imgSrc={imgSrc} altText="Image" />}
    //   </motion.section>
    // </section>
  );
};

export default SectionBannerNative;
