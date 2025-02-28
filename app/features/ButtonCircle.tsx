"use client";

import React, { useEffect, useRef, useState } from "react";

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
      className={`absolute z-20 left-0 bottom-5 w-40 h-40 bg-white rounded-full 
        cursor-pointer transition-transform duration-1000 ease-in-out opacity-100
         ${isButtonHidden ? "transform -translate-x-full" : ""}`}
      onClick={handleScrollButtonClick}
    >
      Cliquer ici pour défiler <br /> v
    </button>
  );
}

export default ButtonCircle;
