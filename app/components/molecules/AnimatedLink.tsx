"use client";

import { useRouter } from "next/navigation";
import { useTransitionStore } from "@/app/lib/useTransitionStore";
import React from "react";

type AnimatedLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  onNavigate?: () => void;
  delayBeforeCurtain?: number;
};

const AnimatedLink = ({
  href,
  children,
  className,
  onNavigate,
  delayBeforeCurtain = 0,
}: AnimatedLinkProps) => {
  const router = useRouter();
  const showCurtain = useTransitionStore((state) => state.showCurtain);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (delayBeforeCurtain > 0) {
      setTimeout(() => {
        showCurtain(() => {
          router.push(href);
          if (onNavigate) onNavigate();
        });
      }, delayBeforeCurtain);
    } else {
      showCurtain(() => {
        router.push(href);
        if (onNavigate) onNavigate();
      });
    }
  };

  return (
    <a href={href} onClick={handleClick} className={className}>
      {children}
    </a>
  );
};

export default AnimatedLink;