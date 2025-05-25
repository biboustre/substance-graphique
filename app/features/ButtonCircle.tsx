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
    <motion.button
      ref={scrollButtonRef}
      initial={{ opacity: 1, x: 0 }}
      animate={isButtonHidden ? { opacity: 0, x: -200 } : { opacity: 1, x: 0 }}
      transition={{ duration: 1, ease: "easeInOut" }}
      className={`absolute z-50 -bottom-12 left-8 md:left-16 md:-bottom-[8vh] bg-transparent cursor-pointer 
         ${
           isButtonHidden
             ? "transform -translate-x-[290px] opacity-0"
             : "opacity-100"
         }
         `}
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
          loading="lazy"
          className="w-[100px] h-[100px] md:w-[192px] md:h-[192px] filter grayscale"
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
          d="M5 10l7 7 7-7"
        />
      </svg>
    </motion.button>
  );
}

export default ButtonCircle;
