import Image from "next/image";
import React, { useState } from "react";
import { FaChevronUp, FaChevronDown } from "react-icons/fa"; // Import des icônes

interface CardInfoQRProps {
  iconSrc: string;
  altIconSrc: string;
  title: string;
  text: string;
  className?: string;
}

const CardInfoQR: React.FC<CardInfoQRProps> = ({
  iconSrc,
  altIconSrc,
  title,
  text,
  className,
}) => {
  const [textIsVisible, setTextIsVisible] = useState<boolean>(false);

  return (
    <section
      className={`w-[90%] md:w-auto md:min-w-[390px] max-w-[390px] h-auto min-h-[350px] max-h-[600px] py-10 sm:px-10 rounded-3xl text-white shadow-[0px_0px_5px_0px_rgba(255,255,255,0.5)] flex flex-col justify-center items-center gap-6 bg-white/10  md:h-auto hover:scale-95 duration-300 ease-in-out font-montserrat ${className}`}
    >
      <figure>
        <Image
          src={iconSrc}
          alt={altIconSrc}
          // style={{ objectFit: "contain" }}
          width={80}
          height={80}
        />
      </figure>

      <h2 className="text-2xl text-center font-bold">{title}</h2>
      <section
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          textIsVisible ? "max-h-[300px]" : "max-h-0"
        }`}
      >
        <p className="text-center 2xl:text-[18px] mt-4">{text}</p>
      </section>
      <button
        className="text-fuchsia-300 font-bold text-lg hover:text-fuchsia-400 duration-300 ease-in-out flex items-center gap-2"
        onClick={() => setTextIsVisible((prev) => !prev)}
      >
        {textIsVisible ? <FaChevronUp /> : <FaChevronDown />}
      </button>
    </section>
  );
};

export default CardInfoQR;
