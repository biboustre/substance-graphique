// "use client";

// import { useEffect, useState } from "react";
// import { usePathname } from "next/navigation";
// import Loading from "../../molecules/loading/loading";

// export default function GlobalLoading({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const [isLoading, setIsLoading] = useState(false); //mettre true si ne marche pas plustard lors du dev
//   const pathname = usePathname();

//   useEffect(() => {
//     setIsLoading(true); // Afficher le chargement

//     const timer = setTimeout(() => {
//       setIsLoading(false);
//     }, 1200);

//     return () => clearTimeout(timer);
//   }, [pathname]); // Déclencher l'effet à chaque changement de route

//   return <>{isLoading ? <Loading /> : children} </>;
// }

"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import CurtainLoader from "@/app/features/CurtainLoader";

export default function GlobalLoading({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showCurtain, setShowCurtain] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setShowCurtain(true);
    setShowContent(false);

    // Durée d'affichage du loader (ajuste si besoin)
    const timer = setTimeout(() => {
      setShowCurtain(false);
      setShowContent(true);
    }, 1200);

    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      <CurtainLoader show={showCurtain} />
      {showContent && children}
    </>
  );
}



// "use client";

// import { useEffect, useState, useRef } from "react";
// import { usePathname } from "next/navigation";
// import CurtainLoader from "@/app/features/CurtainLoader";

// export default function GlobalLoading({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const [showCurtain, setShowCurtain] = useState(false);
//   const [showContent, setShowContent] = useState(false);
//   const [pendingChildren, setPendingChildren] = useState(children);
//   const pathname = usePathname();
//   const prevPath = useRef(pathname);

//   useEffect(() => {
//     if (pathname !== prevPath.current) {
//       setShowCurtain(true);
//       setShowContent(false);
//       setPendingChildren(children); // Garde l'ancienne page visible
//       prevPath.current = pathname;

//       const timer = setTimeout(() => {
//         setShowCurtain(false);
//         setShowContent(true);
//       }, 1200);

//       return () => clearTimeout(timer);
//     } else {
//       setPendingChildren(children);
//       setShowContent(true);
//     }
//   }, [pathname, children]);

//   return (
//     <>
//       {/* Affiche toujours l'ancien contenu tant que le rideau est ouvert */}
//       {(!showContent ? pendingChildren : children)}
//       <CurtainLoader show={showCurtain} />
//     </>
//   );
// }
