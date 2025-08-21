"use client";

import { useEffect, useState } from "react";
import NavHeader from "@/app/components/molecules/navigations/NavHeader";
import HamburgerBtn from "@/app/features/HamburgerBtn";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
// import Btn from "@/app/components/atoms/buttons/Btn";
import AnimatedLink from "@/app/components/molecules/AnimatedLink";

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isImageVisible, setIsImageVisible] = useState(true);

  const handleClickEnter = () => {
    setIsOpen(true);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  const pathname = usePathname();
  const isAptitudesPage = pathname === "/aptitudes";

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      setIsImageVisible(scrollPosition < windowHeight);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className="fixed z-30 w-full px-1 pt-5 md:px-2 xl:px-5 flex justify-between items-center bg-transparent">
      <section>
        <AnimatedLink href="/" onClick={closeMenu}>
          <figure className="flex items-center gap-3 h-auto w-auto">
            <Image
              src="/images/logo/logo.webp"
              alt="logo Substance"
              width={40}
              height={40}
              quality={100}
              className="z-30 h-40 w-40"
              style={{ width: "auto", height: "auto" }}
              priority
            />
            {!isAptitudesPage && isImageVisible && (
              <Image
                src="/images/img-substance.webp"
                alt="logo"
                width={140}
                height={90}
                className="hidden md:block transition-opacity duration-300"
                style={{ width: "auto", height: "auto" }}
                priority
              />
            )}
          </figure>
        </AnimatedLink>
      </section>

      <section className="flex items-center gap-5">
        <AnimatedLink 
          href="/contact"
          className="btn-gradient rounded-full text-[17px] uppercase bg-white  h-12  px-5 font-bold gap-3 hidden md:flex md:items-center border-none scale-90 hover:text-white"
        >
          <Image
            src="/images/logo/logo.webp"
            alt="Button Image"
            width={22}
            height={22}
            className="invert"
          />
          contact !
        </AnimatedLink>
        <section className=" p-2 ">
          <HamburgerBtn
            isOpen={isOpen}
            onclick={handleClickEnter}
            className="text-white h-full"
          />
          <NavHeader isOpen={isOpen} closeMenu={closeMenu} />
        </section>
      </section>
    </header>
  );
};

export default Header;
