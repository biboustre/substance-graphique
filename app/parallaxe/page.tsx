'use client';

import { useEffect, useRef } from "react";
import Scrollbar from "smooth-scrollbar";

export default function TestScroll() {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      const scrollbar = Scrollbar.init(scrollRef.current, {
        damping: 0.07,
        renderByPixels: true,
        alwaysShowTracks: false,
        continuousScrolling: true,
      });
      scrollbar.track.yAxis.element.style.display = "none";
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
        whiteSpace: "nowrap",
        display: "flex",
      }}
    >
      <section style={{ width: "100vw", height: "100vh", background: "red" }} />
      <section style={{ width: "100vw", height: "100vh", background: "blue" }} />
      <section style={{ width: "100vw", height: "100vh", background: "green" }} />
    </div>
  );
}