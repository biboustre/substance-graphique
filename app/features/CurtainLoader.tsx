"use client";
import { motion, AnimatePresence } from "framer-motion";
import Loading from "@/app/components/molecules/loading/loading";

export default function CurtainLoader({
  show,
  onClose,
}: {
  show: boolean;
  onClose?: () => void;
}) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="curtain"
          initial={{ height: 0, bottom: 0 }}
          animate={{ height: "100vh" }}
          exit={{ height: 0 }}
          transition={{ duration: 0.7, ease: [0.77, 0, 0.175, 1] }}
          className="fixed left-0 bottom-0 w-full bg-black/20 z-[9999] flex items-center justify-center"
          style={{ overflow: "hidden" }}
          onAnimationComplete={(def) => {
            if (def === "exit" && onClose) onClose();
          }}
        >
          <Loading />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
