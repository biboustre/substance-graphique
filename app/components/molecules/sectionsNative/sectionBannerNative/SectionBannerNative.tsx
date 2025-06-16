"use client";

import React, { useEffect, useRef, useState } from "react";
import TextSectionNative from "./TextSectionsNative";
import ImageSectionNative from "./ImageSectionNative";

interface SectionBannerNativeProps {
  bgSrcDesktop: string;
  bgSrcMobile: string;
  imgSrc?: string;
  title: string;
  subtitle: string;
  text: string;
  href?: string;
  classNameImg?: string;
  classNameContainerFigure?: string;
  classNameFigure?: string;
  classNameContainertxtImg?: string;
  classNameContainerText?: string;
}

const SectionBannerNative: React.FC<SectionBannerNativeProps> = ({
  bgSrcDesktop,
  bgSrcMobile,
  imgSrc,
  title,
  subtitle,
  text,
  href = "",
  classNameImg = "",
  classNameContainerFigure = "",
  classNameFigure = "",
  classNameContainertxtImg = "",
  classNameContainerText = "",
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [bgSrc, setBgSrc] = useState(bgSrcDesktop); // valeur par défaut

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setMounted(true);
    const handleResize = () => {
      if (window.innerWidth <= 750) {
        setBgSrc(bgSrcMobile);
      } else {
        setBgSrc(bgSrcDesktop);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [bgSrcDesktop, bgSrcMobile]);

  if (!mounted) return null; // ou un loader, ou un squelette

  const parallaxStyle: React.CSSProperties = {
    backgroundAttachment: "fixed",
    backgroundSize: "cover",
    backgroundImage: `url(${bgSrc})`,
  };

  return (
    <section
      ref={sectionRef}
      className="relative h-auto flex pt-5 md:pt-10 lg:pt-20"
      style={parallaxStyle}
    >
      <section
        className={`${classNameContainertxtImg} relative flex flex-col justify-center items-center max-w-[1700px] mx-auto pt-5 md:pt-0 md:flex-row text-white sm:px-2 md:pl-10 xl:pl-0`}
      >
        <TextSectionNative
          title={title}
          subtitle={subtitle}
          text={text}
          href={href}
          classNameContainerText={classNameContainerText}
        />

        {imgSrc && (
          <ImageSectionNative
            imgSrc={imgSrc}
            altText="Image"
            classNameImg={classNameImg}
            classNameContainerFigure={classNameContainerFigure}
            classNameFigure={classNameFigure}
          />
        )}
      </section>
    </section>
  );
};

export default SectionBannerNative;
