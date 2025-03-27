import { useState, useEffect } from "react";
import Link from "next/link";
import Btn from "../../atoms/buttons/Btn";
import { motion, AnimatePresence } from "framer-motion";
import datas from "@/app/data/datas";

interface NavHeaderProps {
  isOpen: boolean;
  closeMenu: () => void;
}

const NavHeader: React.FC<NavHeaderProps> = ({ isOpen, closeMenu }) => {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [animationComplete, setAnimationComplete] = useState(false); // État pour suivre la fin de l'animation

  useEffect(() => {
    if (isOpen) {
      setAnimationComplete(false); // Réinitialise l'état lorsque le menu s'ouvre
    }
  }, [isOpen]);

  return (
    <nav
      className={`fixed inset-0 bg-black flex flex-col items-center justify-center z-90 navHeader ${
        isOpen ? "nav-open" : "nav-close"
      }`}
    >
      <Btn
        onClick={closeMenu}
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

      <ul className="text-white text-6xl uppercase flex flex-col gap-4">
        <AnimatePresence>
          {isOpen &&
            datas.linksHearder.map((link) => (
              <motion.li
                key={link.number}
                className={`relative flex items-center justify-center font-bigNoodle ${
                  hoveredLink && hoveredLink !== link.number
                    ? "text-zinc-600/50 duration-200"
                    : animationComplete
                    ? "duration-200"
                    : ""
                }`}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{
                  duration: 0.5,
                  delay: parseInt(link.number) * 0.1,
                }}
                onAnimationComplete={() => {
                  if (link.number === datas.linksHearder[datas.linksHearder.length - 1].number) {
                    setAnimationComplete(true); // Marque l'animation comme terminée après le dernier lien
                  }
                }}
                onMouseEnter={() => setHoveredLink(link.number)}
                onMouseLeave={() => setHoveredLink(null)}
              >
                <Link
                  href={link.href}
                  onClick={closeMenu}
                  className="flex items-center"
                >
                  <span className="text-2xl transform -translate-y-1/2">
                    {link.number}
                  </span>
                  <span className="ml-6 text-center text-4xl sm:text-5xl 2xl:text-7xl">
                    {link.text}
                  </span>
                </Link>
              </motion.li>
            ))}
        </AnimatePresence>
      </ul>
    </nav>
  );
};

export default NavHeader;