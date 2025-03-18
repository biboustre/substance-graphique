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
    <section className={` w-[90%] h-auto py-10 sm:px-5 rounded-3xl text-white shadow-lg shadow-white flex flex-col justify-center items-center gap-6 bg-white/10 md:w-[300px] lg:w-[336px] hover:scale-95 duration-300 ease-in-out ${className}`}>
      <Image
        src={iconSrc}
        alt={altIconSrc}
        style={{ objectFit: "contain" }}
        width={80}
        height={80}
        className=""
      />
      <h2 className="text-3xl text-center font-bold  lg:text-3xl">{title}</h2>
      <p className="text-center text-xl lg:text-[18px]">{text}</p>
    </section>
  );
};

export default CardInfoQR;
