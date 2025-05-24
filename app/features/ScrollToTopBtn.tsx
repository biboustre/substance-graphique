"use client";

import Image from "next/image";

interface ScrollToTopButtonProps {
  className?: string;
  isFooter?: boolean;
}

const ScrollToTopButton: React.FC<ScrollToTopButtonProps> = ({ className, isFooter }) => {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      id="scrollToTopButton"
      onClick={handleScrollToTop}
      className={
        isFooter
          ? `absolute bottom-4 z-20 right-2  block md:hidden ${className ?? ""}`
          : `fixed bottom-4 z-20 md:right-8 transition-transform duration-300 ease-in-out transform hover:scale-110 hidden md:block ${
              className ?? ""
            }`
      }
    >
      <Image
        src="/images/to-the-top.webp"
        alt="Retour en haut"
        width={64}
        height={64}
        className="md:mr-2 w-[64px] h-[70px]"
        style={{ width: "auto", height: "auto" }} // Maintient le ratio d'aspect
        loading="lazy"
        quality={100}
      />
    </button>
  );
};

export default ScrollToTopButton;
