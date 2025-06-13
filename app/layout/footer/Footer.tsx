import Image from "next/image";
import Link from "next/link";
import React from "react";
import datas from "../../data/datas";
import SocialIcon from "../../components/molecules/SocialIcon";
import ScrollToTopButton from "@/app/features/ScrollToTopBtn";
interface FooterProps {
  className?: string;
  classNameContent?: string;
  classNameTexts?: string;
}

export default function Footer({
  className,
  classNameContent,
  classNameTexts,
}: FooterProps) {
  return (
    <footer
      className={`${className} h-[400px] relative  bg-gradient-to-b from-black`}
    >
      <Image
        src="/images/footer/background-footer-2.webp"
        alt="images dégradé coloré multicolore"
        fill
        className="object-cover -z-10"
        quality={100}
        loading="lazy"
      />
      <section
        className={`absolute inset-0 w-full h-full flex flex-col justify-center gap-10 items-center text-white  ${classNameContent}`}
      >
        <section
          className={`flex flex-col gap-10 items-center justify-center ${classNameTexts}`}
        >
          <h2 className="2xl:text-2xl">Copyright 2025 Subtance Graphique </h2>
          <Link href="/mentions-legales" className="2xl:text-2xl">
            Mention Légales
          </Link>
        </section>

        <section className="flex gap-10 2xl:text-2xl">
          {datas.footer.réseaux.map((réseau, index) => (
            <SocialIcon key={index} icon={réseau.icon} href={réseau.href} />
          ))}
        </section>
      </section>
      {/* <div className="block md:hidden"> */}
        {/* <ScrollToTopButton className="block" /> */}
      {/* </div> */}
      <ScrollToTopButton isFooter />
    </footer>
  );
}
