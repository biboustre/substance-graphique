import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Footer() {
  return (
    <footer className="h-auto bg-black relative">
      <Image
        src="/images/background-footer.webp"
        alt="Logo"
        width={100}
        height={100}
        className="size-full"
      />
      <section className="absolute inset-0 w-full h-full  flex flex-col justify-center gap-5 items-center text-white">
        <h2 className="2xl:text-2xl">Copyright 2024 Subtance Graphique </h2>
        <Link href="" className="2xl:text-2xl">Mention Légales</Link>
        <section className="2xl:text-2xl">QFQFQERGERG</section>
      </section>
    </footer>
  );
}
