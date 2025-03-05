import Image from "next/image";
import Link from "next/link";
import React from "react";

interface FooterProps {
  className?: string;
  classNameContent?: string;
}

export default function Footer({ className, classNameContent }: FooterProps) {
  return (
    <footer className={`${className} relative bg-black`}>
      <Image
        src="/images/background-footer.webp"
        alt="Logo"
        width={100}
        height={100}
        className="size-full"
      />
      <section
        className={`absolute inset-0 w-full h-full flex flex-col justify-center gap-5 items-center text-white ${classNameContent}`}
      >
        <h2 className="2xl:text-2xl">Copyright 2024 Subtance Graphique </h2>
        <Link href="" className="2xl:text-2xl">
          Mention Légales
        </Link>
        <section className="2xl:text-2xl">QFQFQERGERG</section>
      </section>
    </footer>
  );
}

// soccuper du footer dans aptitude. je viens de creeer la classnamcontent en props pour m'en occuper dans le fichier aptitude
