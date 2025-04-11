import React, { useEffect, useRef, useState } from "react";
import TextSectionNative from "./TextSectionsNative";
import ImageSectionNative from "./ImageSectionNative";

interface SectionBannerNativeProps {
  bgSrcDesktop: string;
  bgSrcMobile: string;
  imgSrc: string;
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
  const [bgSrc, setBgSrc] = useState(bgSrcDesktop);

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
  const parallaxStyle = {
    backgroundAttachment: "fixed",
    backgroundSize: "cover",
  };

  return (
    <section
      ref={sectionRef}
      className="relative h-auto flex pt-5 md:pt-10 lg:pt-20 "
      style={{
        backgroundImage: `url(${bgSrc})`,
        ...parallaxStyle,
      }}
    >
      <section className={`${classNameContainertxtImg}flex flex-col justify-center items-center max-w-[1700px] mx-auto pt-5 md:pt-0 md:flex-row text-white sm:px-2 md:pl-10 xl:pl-0`}>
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
