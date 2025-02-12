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
    <section className="flex">
      <section>
        <section className="flex">
          <h1>{title}</h1>
          <Image src={iconSrc} alt={altIcon} height={500} width={500} />
        </section>
        <section>
          <h2>{subtitle}</h2>
          <p>{text}</p>
        </section>
      </section>

      <figure>
        <Image src={imgSrc} alt={alt} height={500} width={500} />
      </figure>
    </section>
  );
};

export default ItemsSliderQrCode;
