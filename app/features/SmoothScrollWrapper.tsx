"use client";

import { useEffect, useRef } from "react";
import Scrollbar from "smooth-scrollbar";

export default function SmoothScrollWrapper({ children }: { children: React.ReactNode }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      const scrollbar = Scrollbar.init(scrollRef.current, {
        damping: 0.07,
        renderByPixels: true,
        alwaysShowTracks: false,
        continuousScrolling: true,
      });
      return () => scrollbar.destroy();
    }
  }, []);

  return (
    <div
      ref={scrollRef}
      style={{
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {children}
    </div>
  );
}