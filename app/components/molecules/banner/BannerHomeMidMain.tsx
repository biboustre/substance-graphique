import Image from "next/image";
import React from "react";
import Btn from "../../atoms/buttons/Btn";

interface BannerTopMainProps {
  imgSrc: string;
  title: string;
  subtitle: string;
  text: string;
  href?: string;
}

const BannerHomeMidMain: React.FC<BannerTopMainProps> = ({
  imgSrc,
  title,
  subtitle,
  text,
  href = "",
}) => {
  return (
    <section className="relative h-screen w-full">
      <Image
        src={imgSrc}
        alt="Background Image"
        layout="fill"
        objectFit="cover"
        quality={80}
        className="z-0"
        loading="lazy"
      />
      <section>
        <section className="absolute inset-0 flex flex-col items-center justify-center z-10 text-white text-center md:flex-row md:justify-between">
          <h1>{title}</h1>
          <hr />
          <h2>{subtitle}</h2>
          <p>{text}</p>
          <Btn href={href}>
            <span>Voir plus</span>
          </Btn>
        </section>
        <section>
          <Image
            src={imgSrc}
            alt="Background Image"
            layout="fill"
            objectFit="cover"
            quality={80}
            className="z-0"
            loading="lazy"
          />
        </section>
      </section>
    </section>
  );
};

export default BannerHomeMidMain;
