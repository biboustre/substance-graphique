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
    <figure className={`lg:px-16 ${className}`}>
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
  );
};

export default imgSectionNative;
