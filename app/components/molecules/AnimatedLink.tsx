// // components/AnimatedLink.tsx
// import { useRouter } from "next/router";
// import React from "react";

// type AnimatedLinkProps = {
//   href: string;
//   children: React.ReactNode;
//     className?: string; // optionnel pour ajouter des classes CSS
// };

// const AnimatedLink = ({ href, children, className }: AnimatedLinkProps) => {
//   const router = useRouter();

//   const handleClick = (e: React.MouseEvent) => {
//     e.preventDefault(); // empêche le lien de changer de page tout de suite
//     // TODO : lancer l'animation ici (rideau)

//     // puis après un délai (par exemple 800ms), changer la route :
//     setTimeout(() => {
//       router.push(href);
//     }, 800); // attend que le rideau se ferme
//   };

//   return (
//     <a href={href} onClick={handleClick} className={`${className}`}>
//       {children}
//     </a>
//   );
// };

// export default AnimatedLink;

"use client";

// import { useRouter } from "next/navigation";
// import { useTransitionStore } from "@/app/lib/useTransitionStore";
// import React from "react";

// type AnimatedLinkProps = {
//   href: string;
//   children: React.ReactNode;
//   className?: string;
//   onNavigate?: () => void;
// };

// const AnimatedLink = ({
//   href,
//   children,
//   className,
//   onNavigate,
// }: AnimatedLinkProps) => {
//   const router = useRouter();
//   const showCurtain = useTransitionStore((state) => state.showCurtain);

//   const handleClick = (e: React.MouseEvent) => {
//     e.preventDefault();
//     showCurtain(() => {
//       router.push(href);
//       if (onNavigate) onNavigate();
//     });
//   };

//   return (
//     <a href={href} onClick={handleClick} className={className}>
//       {children}
//     </a>
//   );
// };

// export default AnimatedLink;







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