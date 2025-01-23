import Image from "next/image";
import React from "react";
import TextSection from "./NativeSectionText";
import ImageSection from "./NativeSectionImg";

interface BannerTopMainProps {
  bgSrc: string;
  imgSrc: string;
  title: string;
  subtitle: string;
  text: string;
  href?: string;
}

const BannerHomeMidMain: React.FC<BannerTopMainProps> = ({
  bgSrc,
  imgSrc,
  title,
  subtitle,
  text,
  href = "",
}) => {
  return (
    <section className="relative h-[100vh] w-full xl:h-[80vh]">
      <Image
        src={bgSrc}
        alt="Background Image"
        layout="fill"
        objectFit="cover"
        quality={80}
        className="z-0"
        loading="lazy"
      />
      <section className="absolute inset-0 flex flex-col-reverse md:flex-row z-10 text-white w-full">
        <TextSection
          title={title}
          subtitle={subtitle}
          text={text}
          href={href}
        />
        <ImageSection imgSrc={imgSrc} altText="Image" />
      </section>
    </section>
  );
};

export default BannerHomeMidMain;
