"use client";

import Image from "next/image";

const ScrollToTopButton: React.FC = () => {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      id="scrollToTopButton"
      onClick={handleScrollToTop}
      className="fixed bottom-4 z-20 right-8 transition-transform duration-300 ease-in-out transform hover:scale-110"
    >
      <Image
        src="/images/to-the-top.webp"
        alt="Retour en haut"
        width={64}
        height={64}
        className="mr-2 w-[64px] h-[70px]"
        style={{ width: "auto", height: "auto" }} // Maintient le ratio d'aspect
        loading="lazy"
        quality={100}
      />
    </button>
  );
};

export default ScrollToTopButton;
