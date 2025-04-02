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
    <section className={` w-[90%] max-w-[316px] h-auto py-10 sm:px-5 rounded-3xl text-white shadow-lg shadow-white flex flex-col justify-center items-center gap-6 bg-white/10 md:w-[300px] md:h-[450px] hover:scale-95 duration-300 ease-in-out 2xl:h-[500px] 2xl:py-0 ${className}`}>
      <figure>
         <Image
        src={iconSrc}
        alt={altIconSrc}
        style={{ objectFit: "contain" }}
        width={80}
        height={80}
        className=""
      />
      </figure>
     
      <h2 className="text-2xl text-center font-bold ">{title}</h2>
      <p className="text-center 2xl:text-[18px]">{text}</p>
    </section>
  );
};

export default CardInfoQR;
