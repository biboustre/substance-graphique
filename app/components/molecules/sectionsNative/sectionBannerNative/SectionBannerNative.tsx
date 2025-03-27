// import React from "react";
import React, { useEffect, useRef, useState } from "react";
// import { useAnimation } from "framer-motion";
// import { useInView } from "react-intersection-observer";
// import useScrollAnimation from "@/app/hooks/use-Scroll-Animation";
import TextSectionNative from "./TextSectionsNative";
import ImageSection from "./ImageSection";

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
  const sectionRef = useRef<HTMLDivElement>(null);
  const [bgSrc, setBgSrc] = useState(bgSrcDesktop);
  // const controls = useAnimation();
  // const { inView } = useInView({ triggerOnce: true });

  // useScrollAnimation(sectionRef, controls);

  useEffect(() => {

    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setBgSrc(bgSrcMobile);
      } else {
        setBgSrc(bgSrcDesktop);
      }
    };

    window.addEventListener("resize", handleResize);

    handleResize();

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [bgSrcDesktop, bgSrcMobile]);

  // useEffect(() => {
  //   if (inView) {
  //     controls.start({ y: 1000, opacity: 1 });
  //   }
  // }, [inView, controls]);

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
      className="relative h-auto pt-5 md:py-10 lg:pt-20 "
      style={{
        backgroundImage: `url(${bgSrc})`,
        ...parallaxStyle,
      }}
    >
      <section className="flex flex-col justify-center items-center max-w-[1900px] mx-auto pt-5 md:pt-0 md:flex-row text-white sm:px-2 md:pl-10 xl:pl-0">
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
