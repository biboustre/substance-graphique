// import React, { useEffect, useState } from 'react';
import Link from "next/link";
import Btn from "../../atoms/buttons/Btn";

interface NavHeaderProps {
  isOpen: boolean;
  toggleMenu: () => void;
}

const links = [
  { number: "01", href: "/", text: "Home" },
  { number: "02", href: "/about", text: "Aptitudes" },
  { number: "03", href: "/services", text: "échantillons" },
  { number: "04", href: "/process", text: "procesus" },
  { number: "05", href: "/qr-codes", text: "qr codes" },
  { number: "06", href: "/printing", text: "impression" },
  { number: "07", href: "/training", text: "formations" },
  { number: "08", href: "/contact", text: "Contact" },
  { number: "09", href: "/faq", text: "faq" },
];

const NavHeader: React.FC<NavHeaderProps> = ({ isOpen, toggleMenu }) => {
  return (
    <nav
      className={`fixed inset-0 bg-black flex flex-col items-center justify-center z-50 navHeader ${
        isOpen ? "nav-open" : "nav-close"
      }`}
    >
      <Btn
        onClick={toggleMenu}
        className="absolute top-4 right-4 text-white focus:outline-none"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="4"
            d="M6 18L18 6M6 6l12 12"
          ></path>
        </svg>
      </Btn>

      <ul className="text-white text-6xl uppercase space-y-4">
        {links.map((link) => (
          <li key={link.number} className="relative flex items-center justify-center">
            <Link href={link.href} className="flex items-center">
                <span className="text-2xl transform -translate-y-1/2">{link.number}</span>
                <span className="ml-6">{link.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default NavHeader;
