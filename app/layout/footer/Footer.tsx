import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Footer() {
  return (
    <footer className="h-80 bg-black relative">
      <Image
        src="/images/background-footer.webp"
        alt="Logo"
        width={100}
        height={100}
        className="size-full"
      />
      <section className="absolute top-0 left-0 w-full h-full  flex flex-col pt-20 gap-5 items-center text-white">
        <h2>Copyright 2024 Subtance Graphique </h2>
        <Link href="">Mention Légales</Link>
        <section>QFQFQERGERG</section>
      </section>
    </footer>
  );
}
