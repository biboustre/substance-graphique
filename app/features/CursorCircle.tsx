// "use client";

// import React, { useEffect, useState, useRef } from "react";
// import { useCursor } from "@/app/contexts/CursorContext";

// const CursorCircle: React.FC = () => {
//   const { resetCursor, isHoveringHoverImage, setIsHoveringHoverImage } = useCursor(); // Utilisation du contexte pour réinitialiser le curseur

//   // const hoverImage = ".hover-image";
//   const [cursorStyle, setCursorStyle] = useState({
//     isHoveringLink: false,
//     cursorImage: null as string | null,
//     size: 40, // Taille par défaut du curseur
//     backgroundColor: "transparent", // Couleur de fond par défaut
//     border: "gray", // Bordure par défaut
//     text: null as string | null, // Texte par défaut (aucun texte)
//   });

//   const mousePosition = useRef({ x: 0, y: 0 }); // Position réelle de la souris
//   const circlePosition = useRef({ x: 0, y: 0 }); // Position interpolée du cercle
//   const [position, setPosition] = useState({ x: 0, y: 0 }); // État pour rendre la position
//   const animationFrameId = useRef<number | null>(null); // Stocke l'identifiant de requestAnimationFrame

//   useEffect(() => {
//     const handleMouseMove = (event: MouseEvent) => {
//       mousePosition.current = { x: event.clientX, y: event.clientY };
//     };

//     const handleMouseOver = (event: MouseEvent) => {
//       const target = event.target as HTMLElement;

//       if (target.closest("Image")) {
//         setCursorStyle((prev) => ({
//           ...prev,
//           isHoveringLink: true,
//           cursorImage: null, // Pas d'image
//           size: 100, // Taille du curseur
//           backgroundColor: "white", // Fond blanc
//           border: "transparent",
//           text: "voir plus", // Texte à afficher
//         }));
//       } else if (target.closest(".hover-image")) {
//         setIsHoveringHoverImage(true);
//         setCursorStyle((prev) => ({
//           ...prev,
//           isHoveringLink: true,
//           cursorImage: "/images/contact-survol.webp",
//           size: 300,
//           border: "transparent",
//         }));
//       } else if (target.closest(".hover-cards")) {
//         setCursorStyle((prev) => ({
//           ...prev,
//           isHoveringLink: true,
//           cursorImage: null, // Pas d'image
//           size: 100, // Taille du curseur
//           backgroundColor: "white", // Fond blanc
//           border: "transparent",
//           text: "voir plus", // Texte à afficher
//         }));
//       } else {
//         setIsHoveringHoverImage(false);
//       }
//     };

//     const handleMouseOut = (event: MouseEvent) => {
//       const target = event.target as HTMLElement;

//       if (
//         target.closest("Image") ||
//         target.closest(".hover-image") ||
//         target.closest(".hover-cards")
//       ) {
//         setIsHoveringHoverImage(false);
//         setCursorStyle((prev) => ({
//           ...prev,
//           isHoveringLink: false,
//           cursorImage: null,
//           size: 40,
//           backgroundColor: "transparent",
//           border: "gray",
//           text: null, // Réinitialise le texte
//         }));
//       }
//     };

//     window.addEventListener("mousemove", handleMouseMove);
//     window.addEventListener("mouseover", handleMouseOver);
//     window.addEventListener("mouseout", handleMouseOut);

//     return () => {
//       window.removeEventListener("mousemove", handleMouseMove);
//       window.removeEventListener("mouseover", handleMouseOver);
//       window.removeEventListener("mouseout", handleMouseOut);
//     };
//   }, []);

//   useEffect(() => {
//     const animate = () => {
//       // interpolation pour lisser le mouvement
//       const distanceX = mousePosition.current.x - circlePosition.current.x;
//       const distanceY = mousePosition.current.y - circlePosition.current.y;

//       // facteur pour éloigner le cercle en mouvement
//       const factor = 0.1; // Contrôle la vitesse de suivi
//       circlePosition.current.x += distanceX * factor;
//       circlePosition.current.y += distanceY * factor;

//       // Met à jour la position du cercle
//       setPosition({
//         x: circlePosition.current.x,
//         y: circlePosition.current.y,
//       });

//       // Stocke l'identifiant de l'animation
//       animationFrameId.current = requestAnimationFrame(animate);
//     };

//     animate(); // Démarre l'animation

//     return () => {
//       // Annule l'animation lors du nettoyage
//       if (animationFrameId.current !== null) {
//         cancelAnimationFrame(animationFrameId.current);
//       }
//     };
//   }, []);

//   // Exemple d'utilisation de resetCursor
//   const handleClick = () => {
//     resetCursor(); // Réinitialise le curseur
//   };

//   return (
//     <div
//       className={` cursor-circle hidden xl:flex justify-center items-center text-center ${
//         cursorStyle.isHoveringLink ? "hovering-link" : ""
//       }`}
//       style={{
//         left: `${position.x}px`,
//         top: `${position.y}px`,
//         width: `${cursorStyle.size}px`,
//         height: `${cursorStyle.size}px`,
//         backgroundImage: cursorStyle.cursorImage
//           ? `url(${cursorStyle.cursorImage})`
//           : "none",
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//         backgroundColor: cursorStyle.backgroundColor || "transparent", // Fond blanc si défini
//         border: `2px solid ${cursorStyle.border}`, // Applique la bordure rouge
//         zIndex: isHoveringHoverImage ? 10 : 1000,
//       }}
//       onClick={handleClick} // Réinitialise le curseur au clic
//     >
//       {cursorStyle.text && (
//         <span
//           style={{
//             color: "black", // Couleur du texte
//             fontSize: "14px",
//             fontWeight: "bold",
//           }}
//         >
//           {cursorStyle.text}
//         </span>
//       )}
//     </div>
//   );
// };
// export default CursorCircle;

"use client";

import React, { useEffect, useState, useRef } from "react";
import { useCursor } from "@/app/contexts/CursorContext";

const CursorCircle: React.FC = () => {
  const { resetCursor, isHoveringHoverImage, setIsHoveringHoverImage } =
    useCursor();

  const [cursorStyle, setCursorStyle] = useState({
    isHoveringLink: false,
    cursorImage: null as string | null,
    size: 40,
    backgroundColor: "transparent",
    border: "gray",
    text: null as string | null,
  });

  const mousePosition = useRef({ x: 0, y: 0 });
  const circlePosition = useRef({ x: 0, y: 0 });
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const animationFrameId = useRef<number | null>(null);

  // Détection mobile (lg = 1024px)
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const handleMouseMove = (event: MouseEvent) => {
      mousePosition.current = { x: event.clientX, y: event.clientY };
    };

    const handleMouseOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      if (target.closest("Image")) {
        setCursorStyle((prev) => ({
          ...prev,
          isHoveringLink: true,
          cursorImage: null,
          size: 100,
          backgroundColor: "white",
          border: "transparent",
          text: "voir plus",
        }));
      } else if (target.closest(".hover-image")) {
        setIsHoveringHoverImage(true);
        setCursorStyle((prev) => ({
          ...prev,
          isHoveringLink: true,
          cursorImage: "/images/contact-survol.webp",
          size: 300,
          border: "transparent",
        }));
      } else if (target.closest(".hover-cards")) {
        setCursorStyle((prev) => ({
          ...prev,
          isHoveringLink: true,
          cursorImage: null,
          size: 100,
          backgroundColor: "white",
          border: "transparent",
          text: "voir plus",
        }));
      } else {
        setIsHoveringHoverImage(false);
      }
    };

    const handleMouseOut = (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      if (
        target.closest("Image") ||
        target.closest(".hover-image") ||
        target.closest(".hover-cards")
      ) {
        setIsHoveringHoverImage(false);
        setCursorStyle((prev) => ({
          ...prev,
          isHoveringLink: false,
          cursorImage: null,
          size: 40,
          backgroundColor: "transparent",
          border: "gray",
          text: null,
        }));
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mouseout", handleMouseOut);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mouseout", handleMouseOut);
    };
  }, [isMobile, setIsHoveringHoverImage]);

  useEffect(() => {
    if (isMobile) return;

    const animate = () => {
      const distanceX = mousePosition.current.x - circlePosition.current.x;
      const distanceY = mousePosition.current.y - circlePosition.current.y;
      const factor = 0.1;
      circlePosition.current.x += distanceX * factor;
      circlePosition.current.y += distanceY * factor;

      setPosition({
        x: circlePosition.current.x,
        y: circlePosition.current.y,
      });

      animationFrameId.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationFrameId.current !== null) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [isMobile]);

  const handleClick = () => {
    resetCursor();
  };

  // Ne rien afficher ni utiliser sur mobile
  if (isMobile) return null;

  return (
    <div
      className={` cursor-circle hidden xl:flex justify-center items-center text-center ${
        cursorStyle.isHoveringLink ? "hovering-link" : ""
      }`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: `${cursorStyle.size}px`,
        height: `${cursorStyle.size}px`,
        backgroundImage: cursorStyle.cursorImage
          ? `url(${cursorStyle.cursorImage})`
          : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundColor: cursorStyle.backgroundColor || "transparent",
        border: `2px solid ${cursorStyle.border}`,
        zIndex: isHoveringHoverImage ? 10 : 1000,
      }}
      onClick={handleClick}
    >
      {cursorStyle.text && (
        <span
          style={{
            color: "black",
            fontSize: "14px",
            fontWeight: "bold",
            fontFamily: "montserrat",
          }}
        >
          {cursorStyle.text}
        </span>
      )}
    </div>
  );
};

export default CursorCircle;
