"use client";

import { usePathname } from "next/navigation";
import React from "react";

interface TitleBannerMainProps {
  title?: string;
  className?: string;
}

function TitleBannerMain({ title, className }: TitleBannerMainProps) {
  const pathname = usePathname();
  const isNative = pathname === "/";

  return (
    <h1
    className={`${
      isNative
        ? "text-6xl md:text-7xl lg:text-8xl 2xl:text-9xl uppercase font-bigNoodle tracking-wider max-w-[1200px]"
        : "text-6xl sm:text-9xl uppercase font-bigNoodle tracking-wider max-w-[700px] 2xl:text-[150px]"
    } ${className}`}
    >
      {title}
    </h1>
  );
}

export default TitleBannerMain;
