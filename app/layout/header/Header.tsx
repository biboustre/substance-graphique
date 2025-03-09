"use client";

import { useEffect, useState } from "react";
import NavHeader from "@/app/components/molecules/navigations/NavHeader";
import Btn from "@/app/components/atoms/buttons/Btn";
import HamburgerBtn from "@/app/features/HamburgerBtn";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isImageVisible, setIsImageVisible] = useState(true);

  const handleMouseEnter = () => {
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
    <header className="fixed z-20 w-full p-1 md:p-2 xl:p-5 flex justify-between items-center bg-transparent">
      <section>
        <Link href="/">
          <figure className="flex items-center gap-2">
            <Image
              src="/images/logo/logo.webp"
              alt="logo"
              width={60}
              height={60}
              className="relative z-50 size-auto"
              priority
            />
            {!isAptitudesPage && isImageVisible && (
              <Image
                src="/images/logo/img-substance.webp"
                alt="logo"
                width={150}
                height={100}
                className="hidden md:block transition-opacity duration-300 size-auto"
                priority
              />
            )}
          </figure>
        </Link>
      </section>

      <section className="flex items-center gap-5">
        <Btn
          href="/contact"
          className="btn-gradient bg-gradient-to-r from-pink-500 to-yellow-500 bg-clip-text text-transparent border-2 h-16 rounded-full px-5 font-bold gap-3 hidden md:flex md:items-center"
        >
          <Image
            src="/images/logo/logo.webp"
            alt="Button Image"
            width={40}
            height={24}
          />
          <p className="uppercase text-[25px]">contact !</p>
        </Btn>
        <section className="rounded-full p-4 border-2">
          <HamburgerBtn
            isOpen={isOpen}
            onMouseEnter={handleMouseEnter}
            className="text-white h-full"
          />
          <NavHeader isOpen={isOpen} closeMenu={closeMenu} />
        </section>
      </section>
    </header>
  );
};

export default Header;