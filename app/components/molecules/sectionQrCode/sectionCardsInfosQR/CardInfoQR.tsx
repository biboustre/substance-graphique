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
    <section className={` sm:w-[400px] h-[500px] sm:px-10 rounded-3xl text-white py-10 shadow-lg shadow-white flex flex-col justify-center items-center gap-10 bg-white/10 ${className}`}>
      <Image
        src={iconSrc}
        alt={altIconSrc}
        objectFit="contain"
        width={80}
        height={80}
        className=""
      />
      <h2 className="text-3xl text-center font-bold">{title}</h2>
      <p className="text-center text-xl">{text}</p>
    </section>
  );
};

export default CardInfoQR;
