import Image from "next/image";
import React from "react";

interface ItemsSliderQrCodeProps {
  title: string;
  iconSrc: string;
  alt: string;
  altIcon: string;
  subtitle: string;
  text: string;
  imgSrc: string;
}

const ItemsSliderQrCode: React.FC<ItemsSliderQrCodeProps> = ({
  title,
  iconSrc,
  alt,
  altIcon,
  subtitle,
  text,
  imgSrc,
}) => {
  return (
    <section className="flex md:px-14 border-x-2">
      <section className="w-1/2 flex flex-col gap-8">
        <section className="flex items-center gap-5">
          <h1 className="font-bigNoodle text-4xl">{title}</h1>
          <Image src={iconSrc} alt={altIcon} height={50} width={50}  />
        </section>
        <section className="flex flex-col gap-5">
          <h2 className="text-xl">{subtitle}</h2>
          <p>{text}</p>
        </section>
      </section>

      <figure className="w-1/2">
        <Image src={imgSrc} alt={alt} height={500} width={500} />
      </figure>
    </section>
  );
};

export default ItemsSliderQrCode;
