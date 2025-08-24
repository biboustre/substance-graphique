"use client";

import { motion, AnimatePresence } from "framer-motion";
import Loading from "@/app/components/molecules/loading/loading";
import { useEffect, useState } from "react";

interface CurtainLoaderProps {
  show: boolean;
  onClose?: () => void;
}

export default function CurtainLoader({ show, onClose }: CurtainLoaderProps) {
  const [showLoading, setShowLoading] = useState(false);
  useEffect(() => {
    let showTimeout: NodeJS.Timeout;
    let hideTimeout: NodeJS.Timeout;
    if (show) {
      // Affiche le logo après l'ouverture du rideau (700ms)
      showTimeout = setTimeout(() => {
        setShowLoading(true);
        // Le cache exactement 1 seconde après son apparition
        hideTimeout = setTimeout(() => setShowLoading(false), 1400);
      }, 700);
    } else {
      // Si le rideau se ferme avant la fin de la seconde, on cache tout de suite
      setShowLoading(false);
    }
    return () => {
      clearTimeout(showTimeout);
      clearTimeout(hideTimeout);
    };
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <section>
          <motion.div
            key="curtain"
            initial={{ y: "100%", scaleY: 0, opacity: 0 }}
            animate={{ y: 0, scaleY: 1, opacity: 1 }}
            exit={{ y: "-100%", scaleY: 1, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.77, 0, 0.175, 1] }}
            className="fixed left-0 bottom-0 w-full h-screen bg-[#131313] z-[9999] flex items-end justify-center"
            style={{ overflow: "hidden" }}
            onAnimationComplete={(def) => {
              if (def === "exit" && onClose) onClose();
            }}
          >
            {showLoading && <Loading />}
          </motion.div>
        </section>
      )}
    </AnimatePresence>
  );
}
