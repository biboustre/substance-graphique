import Image from "next/image";
import React from "react";

interface CardInfoQRProps {
    iconSrc: string;
    altIconSrc: string;
    title: string;
    text: string;
    className?: string;
    }

const CardInfoQR: React.FC<CardInfoQRProps> = ({iconSrc, altIconSrc, title, text, className}) => {
  return (
    <section className={`w-72 sm:w-[400px] h-[500px] sm:px-10 border-2 text-white border-white py-10 flex flex-col justify-center items-center gap-10 ${className}`}>
      <Image
        src={iconSrc}
        alt={altIconSrc}
        objectFit="contain"
        width={80}
        height={80}
        className=""
      />
      <h2 className="text-2xl sm:text-3xl text-center font-bold">{title}</h2>
      <p className="text-center sm:text-xl">{text}</p>
    </section>
  );
};

export default CardInfoQR;
