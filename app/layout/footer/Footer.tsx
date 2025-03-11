import Image from "next/image";
import Link from "next/link";
import React from "react";
import datas from "../../data/datas";
import SocialIcon from "../../components/molecules/SocialIcon";
interface FooterProps {
  className?: string;
  classNameContent?: string;
  classNameTexts?: string;
}

export default function Footer({ className, classNameContent, classNameTexts }: FooterProps) {
  return (
    <footer className={`${className} relative bg-black`}>
      <Image
        src="/images/background-footer.webp"
        alt="Logo"
        width={100}
        height={100}
        className="size-full"
        quality={100}
        loading="lazy"
      />
      <section
        className={`absolute inset-0 w-full h-full flex flex-col justify-center gap-10 items-center text-white  ${classNameContent}`}
      >
        <section className={`flex flex-col gap-10 items-center justify-center ${classNameTexts} `}>
          <h2 className="2xl:text-2xl">Copyright 2024 Subtance Graphique </h2>
          <Link href="" className="2xl:text-2xl">
            Mention Légales
          </Link>
        </section>

        <section className="flex gap-10 2xl:text-2xl">
          {datas.footer.réseaux.map((réseau, index) => (
            <SocialIcon key={index} icon={réseau.icon} href={réseau.href} />
          ))}
        </section>
      </section>
    </footer>
  );
}

// soccuper du footer dans aptitude. je viens de creeer la classnamcontent en props pour m'en occuper dans le fichier aptitude
