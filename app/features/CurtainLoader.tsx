// "use client";
// import { motion, AnimatePresence } from "framer-motion";
// import Loading from "@/app/components/molecules/loading/loading";

// export default function CurtainLoader({
//   show,
//   onClose,
// }: {
//   show: boolean;
//   onClose?: () => void;
// }) {
//   return (
//     <AnimatePresence>
//       {show && (
//         <motion.div
//           key="curtain"
//           initial={{ y: "100%", scaleY: 1, opacity: 1 }}
//             animate={{ y: 0, scaleY: 1, opacity: 1 }}
//             exit={{ y: "-100%", scaleY: 0.7, opacity: 0 }}
//           transition={{ duration: 0.7, ease: [0.77, 0, 0.175, 1] }}
//           className="fixed left-0 bottom-0 w-full h-screen bg-gray-800 z-[9999] flex items-center justify-center"
//           style={{ overflow: "hidden", transformOrigin: "top" }}
//           onAnimationComplete={(def) => {
//             if (def === "exit" && onClose) onClose();
//           }}
//         >
//           <Loading />
//         </motion.div>
//       )}
//     </AnimatePresence>
//   );
// }
// FGDSFG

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
    let timeout: NodeJS.Timeout;
    let hideTimeout: NodeJS.Timeout;
    if (show) {
      timeout = setTimeout(() => setShowLoading(true), 600); // délai en ms
    } else {
      // Cache le loader 150ms avant la fin de l'anim (anim = 700ms)
      hideTimeout = setTimeout(() => setShowLoading(false), 550);
    }
    return () => {
      clearTimeout(timeout);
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
