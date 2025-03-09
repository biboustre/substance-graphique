'use client';

import React, { useEffect } from 'react';

const ScrollToTopButton: React.FC = () => {
  useEffect(() => {
    const handleScrollToTop = () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const button = document.getElementById('scrollToTopButton');
    if (button) {
      button.addEventListener('click', handleScrollToTop);
    }

    return () => {
      if (button) {
        button.removeEventListener('click', handleScrollToTop);
      }
    };
  }, []);

  return (
    <button
      id="scrollToTopButton"
      className="fixed bottom-4 z-20 right-4 font-bold text-xl bg-black text-white hover:border-2  px-4 py-6 rounded-full transition-transform duration-300 ease-in-out transform hover:scale-110 hover:bg-black/80"
    >
      Retour <br /> en haut
    </button>
  );
};

export default ScrollToTopButton;