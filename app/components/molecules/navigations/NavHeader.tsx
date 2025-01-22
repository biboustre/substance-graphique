// import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Btn from '../../atoms/buttons/Btn';

interface NavHeaderProps {
  isOpen: boolean;
  toggleMenu: () => void;
}

const NavHeader: React.FC<NavHeaderProps> = ({ isOpen, toggleMenu }) => {

  return (
    <nav
      className={`fixed inset-0 bg-black flex flex-col items-center justify-center z-50 navHeader ${
        isOpen ? 'nav-open' : 'nav-close'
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

      <ul className="text-white text-2xl space-y-4">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/about">About</Link>
        </li>
        <li>
          <Link href="/services">Services</Link>
        </li>
        <li>
          <Link href="/contact">Contact</Link>
        </li>
      </ul>
    </nav>
  );
};

export default NavHeader;