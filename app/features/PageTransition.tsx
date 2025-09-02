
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
