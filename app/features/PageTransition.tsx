// "use client";

// import { useEffect, useState } from "react";
// import { usePathname } from "next/navigation";
// import { motion, AnimatePresence } from "framer-motion";

// export default function PageTransition({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const [displayChildren, setDisplayChildren] = useState(children);
//   const pathname = usePathname();

//   useEffect(() => {
//     const timeout = setTimeout(() => {
//       setDisplayChildren(children);
//     }, 800); // Durée totale de l'animation (ajuste si besoin)
//     return () => clearTimeout(timeout);
//   }, [pathname, children]);

//   return (
//     <AnimatePresence mode="wait">
//       <motion.div
//         key={pathname}
//         initial={{ opacity: 0, y: 120 }}
//         animate={{
//           opacity: [0, 0, 1], // apparition progressive
//           y: [120, 40, 0], // monte du bas vers le haut
//           transition: {
//             duration: 1,
//             ease: [0.16, 1, 0.3, 1], // ralentissement marqué à la fin
//             opacity: { duration: 0.7, ease: "linear" }, // opacité plus rapide, mais progressive
//           },
//         }}
//         exit={{
//           opacity: 0,
//           y: +100,
//           transition: { duration: 0.5, ease: [0.65, 0, 0.35, 1] },
//         }}
//         className="transition-wrapper relative bg-black/20"
//         // style={{ willChange: "opacity, transform" }}
//       >
//         {displayChildren}
//       </motion.div>
//     </AnimatePresence>
//   );
// }

















"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useTransitionStore } from "@/app/lib/useTransitionStore";
import CurtainLoader from "@/app/features/CurtainLoader";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const isVisible = useTransitionStore((state) => state.isVisible);
  const hideCurtain = useTransitionStore((state) => state.hideCurtain);
  const pathname = usePathname();

  useEffect(() => {
    // Cache le rideau dès que la route a changé
    if (isVisible) {
      hideCurtain();
    }
  }, [pathname]);

  return (
    <>
      {children}
      <CurtainLoader show={isVisible} onClose={hideCurtain} />
    </>
  );
}
