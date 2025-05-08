// "use client";

// import { useEffect, useState } from "react";
// import { usePathname } from "next/navigation";

// export default function PageTransition({ children }: { children: React.ReactNode }) {
//   const [isAnimating, setIsAnimating] = useState(false);
//   const pathname = usePathname();

//   useEffect(() => {
//     setIsAnimating(true);
//     const timeout = setTimeout(() => setIsAnimating(false), 500); // Durée de l'animation (0.6s)
//     return () => clearTimeout(timeout);
//   }, [pathname]);

//   return (
//     <div className={`transition-wrapper ${isAnimating ? "page-transition" : ""}`}>
//       {children}
//     </div>
//   );
// }