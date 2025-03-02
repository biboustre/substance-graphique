"use client";

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

function ButtonCircle() {
  const scrollButtonRef = useRef<HTMLButtonElement>(null);
  const [isButtonHidden, setIsButtonHidden] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsButtonHidden(true);
      } else {
        setIsButtonHidden(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleScrollButtonClick = () => {
    if (scrollButtonRef.current) {
      window.scrollTo({
        top:
          scrollButtonRef.current.offsetTop +
          scrollButtonRef.current.clientHeight,
        behavior: "smooth",
      });
      setIsButtonHidden(true);
    }
  };
  return (
    
       <button
      ref={scrollButtonRef}
      className={`absolute z-20 left-16 -bottom-16 bg-transparent
        cursor-pointer transition-transform duration-1000 ease-in-out opacity-100
         ${isButtonHidden ? "transform -translate-x-[290px]" : ""}`}
      onClick={handleScrollButtonClick}
    >
      <motion.figure
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
      >
        <Image
          src="/images/svg/circle.svg"
          alt="arrow-up"
          width={192}
          height={192}
        />
      </motion.figure>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-12 h-12 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
    </button>   
  );
}

export default ButtonCircle;
