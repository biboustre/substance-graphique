import React from "react";
import TitleMain from "@/app/components/atoms/titles/TitleMain";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

interface CardsAperçuPropositionProps {
  index: number;
  src: string;
  alt: string;
  title: string;
  text: string;
  href?: string;
}

// modifier le nom en suprimant "proposition"
const CardsAperçuProposition: React.FC<CardsAperçuPropositionProps> = ({
  index,
  src,
  alt,
  title,
  text,
  href = "",
}) => {
  const getFigureClass = (index: number) => {
    switch (index) {
      case 0:
      case 3:
      case 4:
        return "h-[300px] w-full md:h-[30vw] md:w-[45vw] max-w-[1240px] max-h-[5745px]";
      case 1:
      case 2:
      case 5:
        return "h-[350px] w-full md:h-[20vw] md:w-[35vw]  md:mx-auto max-w-[857px] max-h-[714px]";
      case 6:
        return "h-[300px] w-full max-w-[840px] max-h-[510px] md:h-[30vw] md:w-[45vw] md:col-span-2 md:justify-self-center";
      default:
        return "h-[150px] w-full";
    }
  };

  return (
    <motion.figure
      className={`relative group inline-block cursor-pointer overflow-hidden rounded-xl hover:rounded-none ${getFigureClass(
        index
      )}`}
      initial={{ opacity: 0, y: 0 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 0.95 }}
      viewport={{ once: true }}
      transition={{
        opacity: { duration: 2, delay: 0.5 },
        scale: { duration: 0.4 },
      }}
    >
      <Link href={href} className="size-full inline-block hover-cards">
        <motion.figure
          initial={{ scale: 1.2 }} // Zoom initial de l'image
          whileInView={{ scale: 1 }} // Dézoom progressif
          viewport={{ once: true, amount: 0.2 }} // Déclenchement lorsque 50% de l'image est visible
          transition={{ duration: 2 }} // Durée de l'animation
          className="relative size-full "
        >
          <Image
            src={src}
            alt={alt}
            fill
            quality={100}
            loading="lazy"
            className="rounded-xl object-cover duration-500 group-hover:scale-110 hover:rounded-none "
          />
        </motion.figure>

        <figcaption className="absolute inset-0 w-[110%] flex flex-col items-center justify-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20 rounded-xl hover:rounded-none">
          <TitleMain className="text-2xl font-bold text-white" title={title} />
          <p className="text-lg text-white">{text}</p>
        </figcaption>
      </Link>
    </motion.figure>
  );
};

export default CardsAperçuProposition;
