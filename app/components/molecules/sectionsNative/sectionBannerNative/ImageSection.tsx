import Image from "next/image";
import React from "react";

interface NativeSectionImgProps {
  imgSrc: string;
  altText: string;
  className?: string;
}

const imgSectionNative: React.FC<NativeSectionImgProps> = ({
  imgSrc,
  altText,
  className = "",
}) => {
  return (
    <figure className={`lg:px-16 ${className}`}>
      <Image
        src={imgSrc}
        alt={altText}
        width={500}
        height={500}
        quality={80}
        className="rounded-lg"
        loading="lazy"
      />
    </figure>
  );
};

export default imgSectionNative;
