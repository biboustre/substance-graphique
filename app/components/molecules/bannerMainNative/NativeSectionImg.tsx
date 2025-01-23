import Image from "next/image";
import React from "react";

interface NativeSectionImgProps {
  imgSrc: string;
  altText: string;
}

const NativeSectionImg: React.FC<NativeSectionImgProps> = ({ imgSrc, altText }) => {
  return (
    <section className="flex justify-center items-center w-full h-1/2 md:w-1/2 md:h-full p-4">
      <figure className="relative w-full h-[50vh] md:h-full">
        <Image
          src={imgSrc}
          alt={altText}
          layout="fill"
          objectFit="contain"
          quality={80}
          className="rounded-lg"
          loading="lazy"
        />
      </figure>
    </section>
  );
};

export default NativeSectionImg;