import Image from "next/image";
import React from "react";
import Btn from "../../atoms/buttons/Btn";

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
    <section className="relative h-[70vh] w-full">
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
        <section className="w-full h-1/2 md:w-1/2 p-4 gap-3 md:justify-center md:gap-5 flex flex-col  md:h-full xl:justify-start xl:pt-20 xl:pl-20">
          <h1 className="text-7xl uppercase font-bigNoodle md:text-8xl xl:text-9xl">
            {title}
          </h1>
          <hr className=" w-full border-t-2 border-white" />
          <h2 className="text-3xl md:text-4xl">{subtitle}</h2>
          <p className="mt-4 text-[20px]">{text}</p>
          {href && (
            <Btn
              href={href}
              className="mx-auto md:self-start mt-6 px-4 py-2 border-2 text-center text-white rounded-full w-32 "
            >
              <span>Voir plus</span>
            </Btn>
          )}
        </section>

        <section className="flex justify-center items-center w-full h-1/2 md:w-1/2 md:h-full p-4">
          <figure className="relative w-full h-[50vh] md:h-full ">
            <Image
              src={imgSrc}
              alt="Image"
              layout="fill"
              objectFit="contain"
              quality={80}
              className="rounded-lg"
              loading="lazy"
            />
          </figure>
        </section>
      </section>
    </section>
  );
};

export default BannerHomeMidMain;

// md:pt-10 md:pl-16 xl:pt-20 xl:pl-20
