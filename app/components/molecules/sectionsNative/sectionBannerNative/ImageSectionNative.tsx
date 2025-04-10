import Image from "next/image";
import React from "react";

interface NativeSectionImgProps {
  imgSrc: string;
  altText: string;
  className?: string;
  classNameImg?: string;
}

const imgSectionNative: React.FC<NativeSectionImgProps> = ({
  imgSrc,
  altText,
  className = "",
  classNameImg = "",
}) => {
  return (
    <section className={`w-full md:w-1/2 flex justify-center 2xl:w-[730px] xl:w-[530px] ${className}`}>
      <figure className={`lg:px-16 flex justify-center  `}>
      <Image
        src={imgSrc}
        alt={altText}
        width={800}
        height={800}
        quality={100}
        className={`rounded-lg ${classNameImg}`}
        loading="lazy"
      />
    </figure>
    </section>
    
  );
};

export default imgSectionNative;
