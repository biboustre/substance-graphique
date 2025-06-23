import Image from "next/image";
import React from "react";

interface NativeSectionImgProps {
  imgSrc: string;
  altText: string;
  classNameContainerFigure?: string;
  classNameImg?: string;
  classNameFigure?: string;
}

const imgSectionNative: React.FC<NativeSectionImgProps> = ({
  imgSrc,
  altText,
  classNameContainerFigure = "",
  classNameImg = "",
  classNameFigure = "",
}) => {
  return (
    <section className={`w-full md:w-1/2 flex justify-center 2xl:w-[730px] xl:w-[530px]  ${classNameContainerFigure}`}>
      <figure className={`lg:px-16 flex justify-center  ${classNameFigure}`}>
      <Image
        src={imgSrc}
        alt={altText}
        width={800}
        height={800}
        quality={100}
        className={`rounded-lg  ${classNameImg}`}
        loading="lazy"
      />
    </figure>
    </section>
    
  );
};

export default imgSectionNative;
