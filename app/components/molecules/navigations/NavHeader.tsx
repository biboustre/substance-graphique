// import { useEffect, useState } from "react";
// import Link from "next/link";
// import Btn from "../../atoms/buttons/Btn";
// import { motion, AnimatePresence } from "framer-motion";
// import datas from "@/app/data/datas";

// interface NavHeaderProps {
//   isOpen: boolean;
//   closeMenu: () => void;
// }

// const NavHeader: React.FC<NavHeaderProps> = ({ isOpen, closeMenu }) => {
//   const [hoveredLink, setHoveredLink] = useState<string | null>(null);
//   const [isClosing, setIsClosing] = useState(false); // État pour gérer la fermeture différée du fond noir
//   const [showLinks, setShowLinks] = useState(false);

//   useEffect(() => {
//     if (isOpen) {
//       const timeout = setTimeout(() => setShowLinks(true), 700); // délai avant apparition des liens
//       return () => clearTimeout(timeout);
//     } else {
//       setShowLinks(false);
//     }
//   }, [isOpen]);

//   const handleCloseMenu = () => {
//     setIsClosing(true); // Démarre la fermeture différée pour le fond noir
//     setHoveredLink(null);
//     setTimeout(() => {
//       closeMenu(); // Ferme réellement le menu après un délai
//       setIsClosing(false); // Réinitialise l'état
//     }, 1500); // Délai pour la disparition du fond noir
//   };

//   return (
//     <nav
//       className={`fixed inset-0 flex flex-col items-center justify-center z-90 navHeader ${
//         isOpen || isClosing ? "bg-black nav-open" : "bg-transparent nav-close"
//       }`}
//     >
//       {/* Bouton de fermeture */}
//       <Btn
//         onClick={handleCloseMenu}
//         className="absolute top-9 right-7 text-white focus:outline-none"
//       >
//         <svg
//           className="w-6 h-6"
//           fill="none"
//           stroke="currentColor"
//           viewBox="0 0 24 24"
//           xmlns="http://www.w3.org/2000/svg"
//         >
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeWidth="4"
//             d="M6 18L18 6M6 6l12 12"
//           ></path>
//         </svg>
//       </Btn>

//       {/* Liste des liens */}
//       <ul className="text-white text-6xl uppercase flex flex-col gap-4">
//         <AnimatePresence>
//           {isOpen && !isClosing && showLinks && // Les liens disparaissent immédiatement
//             datas.linksHearder.map((link) => (
//               <motion.li
//                 key={link.number}
//                 className={`relative flex items-center justify-center font-bigNoodle transition-colors duration-500 ${
//                   hoveredLink && hoveredLink !== link.number
//                     ? "text-zinc-700 duration-200"
//                     : ""
//                 }`}
//                 initial={{ opacity: 0, y: 150 }} // Animation d'apparition
//                 animate={{ opacity: 1, y: 0 }} // Animation d'état visible
//                 exit={{ opacity: 0, y: -150,  }} // Animation de fermeture (disparaît vers le haut)
//                 transition={{
//                   duration: 0.7,
//                   ease: [0.25, 0.1, 0.25, 1],
//                   delay: parseInt(link.number) * 0.05,
//                 }}
//                 onMouseEnter={() => setHoveredLink(link.number)}
//                 onMouseLeave={() => setHoveredLink(null)}
//               >
//                 <Link
//                   href={link.href}
//                   onClick={handleCloseMenu}
//                   className="flex items-center"
//                 >
//                   <span className="text-2xl transform -translate-y-1/2 text-zinc-600">
//                     {link.number}
//                   </span>
//                   <span className="ml-6 text-center text-4xl sm:text-5xl 2xl:text-7xl">
//                     {link.text}
//                   </span>
//                 </Link>
//               </motion.li>
//             ))}
//         </AnimatePresence>
//       </ul>
//     </nav>
//   );
// };

// export default NavHeader;

"use client";

import { useEffect, useState } from "react";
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
  const [isClosing, setIsClosing] = useState(false);
  const [showLinks, setShowLinks] = useState(false);
  const [showCloseBtn, setShowCloseBtn] = useState(true);

  // Désactive le scroll vertical quand le menu est ouvert
  useEffect(() => {
    if (isOpen || isClosing) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen, isClosing]);

  useEffect(() => {
    if (isOpen) {
      setShowCloseBtn(true);
      const timeout = setTimeout(() => setShowLinks(true), 700);
      return () => clearTimeout(timeout);
    } else {
      setShowLinks(false);
      setShowCloseBtn(false);
    }
  }, [isOpen]);

  const handleCloseMenu = () => {
    setShowCloseBtn(false); // Masque la croix immédiatement avec animation
    setIsClosing(true);
    setHoveredLink(null);
    setTimeout(() => {
      closeMenu();
      setIsClosing(false);
    }, 1500);
  };

  return (
    <nav
      className={`fixed inset-0 flex flex-col items-center justify-center z-90 navHeader ${
        isOpen || isClosing ? "bg-black nav-open" : "bg-transparent nav-close"
      }`}
    >
      {/* Bouton de fermeture animé */}
      <AnimatePresence>
        {showCloseBtn && isOpen && !isClosing && (
          <motion.div
            key="close-btn"
            initial={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.18, ease: "easeInOut" }}
            className="absolute top-9 right-7"
          >
            <Btn
              onClick={handleCloseMenu}
              className="text-white focus:outline-none"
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
          </motion.div>
        )}
      </AnimatePresence>

      {/* Liste des liens */}
      <ul className="text-white text-6xl uppercase flex flex-col gap-4">
        <AnimatePresence>
          {isOpen &&
            !isClosing &&
            showLinks &&
            datas.linksHearder.map((link) => (
              <motion.li
                key={link.number}
                className={`relative flex items-center justify-center font-bigNoodle transition-colors duration-500 ${
                  hoveredLink && hoveredLink !== link.number
                    ? "text-zinc-700 duration-200"
                    : ""
                }`}
                initial={{ opacity: 0, y: 150 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -150 }}
                transition={{
                  duration: 0.7,
                  ease: [0.25, 0.1, 0.25, 1],
                  delay: parseInt(link.number) * 0.05,
                }}
                onMouseEnter={() => setHoveredLink(link.number)}
                onMouseLeave={() => setHoveredLink(null)}
              >
                <Link
                  href={link.href}
                  onClick={handleCloseMenu}
                  className="flex items-center"
                >
                  <span className="text-2xl transform -translate-y-1/2 text-zinc-600">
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
