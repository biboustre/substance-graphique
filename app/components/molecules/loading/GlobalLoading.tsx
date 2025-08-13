// "use client";

// import { useEffect, useState } from "react";
// import { usePathname } from "next/navigation";
// import CurtainLoader from "@/app/features/CurtainLoader";

// export default function GlobalLoading({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const [showCurtain, setShowCurtain] = useState(false);
//   const [showContent, setShowContent] = useState(false);
//   const pathname = usePathname();

//   useEffect(() => {
//     setShowCurtain(true);
//     setShowContent(false);

//     // Le rideau disparaît 300ms avant le contenu
//     const curtainTimer = setTimeout(() => {
//       setShowCurtain(false);
//     }, 1950);
//     const contentTimer = setTimeout(() => {
//       setShowContent(true);
//     }, 2000);

//     return () => {
//       clearTimeout(curtainTimer);
//       clearTimeout(contentTimer);
//     };
//   }, [pathname]);

//   return (
//     <>
//       <CurtainLoader show={showCurtain} />
//       {showContent && children}
//     </>
//   );
// }






// // "use client";

// // import { useEffect, useState, useRef } from "react";
// // import { usePathname } from "next/navigation";
// // import CurtainLoader from "@/app/features/CurtainLoader";

// // export default function GlobalLoading({
// //   children,
// // }: {
// //   children: React.ReactNode;
// // }) {
// //   const [showCurtain, setShowCurtain] = useState(false);
// //   const [showContent, setShowContent] = useState(false);
// //   const [pendingChildren, setPendingChildren] = useState(children);
// //   const pathname = usePathname();
// //   const prevPath = useRef(pathname);

// //   useEffect(() => {
// //     if (pathname !== prevPath.current) {
// //       setShowCurtain(true);
// //       setShowContent(false);
// //       setPendingChildren(children); // Garde l'ancienne page visible
// //       prevPath.current = pathname;

// //       const timer = setTimeout(() => {
// //         setShowCurtain(false);
// //         setShowContent(true);
// //       }, 1200);

// //       return () => clearTimeout(timer);
// //     } else {
// //       setPendingChildren(children);
// //       setShowContent(true);
// //     }
// //   }, [pathname, children]);

// //   return (
// //     <>
// //       {/* Affiche toujours l'ancien contenu tant que le rideau est ouvert */}
// //       {(!showContent ? pendingChildren : children)}
// //       <CurtainLoader show={showCurtain} />
// //     </>
// //   );
// // }
