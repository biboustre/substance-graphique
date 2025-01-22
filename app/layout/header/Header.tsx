"use client";

import Image from "next/image";
import React, { useState } from "react";
import "../../../app/globals.css";
import HamburgerBtn from "@/app/features/hamburgerMenu/HamburgerBtn";
import NavHeader from "@/app/components/molecules/navigations/NavHeader";
import Btn from "@/app/components/atoms/buttons/Btn";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="p-5 flex justify-between items-center">
      <section>
        <figure className="flex items-center">
          <Image
            src="/images/logo/logo.webp"
            alt="logo"
            width={100}
            height={100}
          />
          <Image
            src="/images/logo/img-substance.webp"
            alt="logo"
            width={250}
            height={100}
            className="h-16"
          />
        </figure>
      </section>

      <section className="flex items-center gap-5">
        <Btn className="btn-gradient text-white flex items-center h-16 rounded-full px-5 font-bold gap-3">
          <Image
            src="/images/logo/logo.webp"
            alt="Button Image"
            width={40}
            height={24}
          />
          <p className="uppercase text-[25px]">contact !</p>
        </Btn>
        <section className="rounded-full bg-blue-500 p-4 bg-fuchsia-950 bg-opacity-60">
          <HamburgerBtn
            isOpen={isOpen}
            onClick={toggleMenu}
            className="text-white focus:outline-none"
          />
          <NavHeader isOpen={isOpen} toggleMenu={toggleMenu} />
        </section>
      </section>
    </header>
  );
}
