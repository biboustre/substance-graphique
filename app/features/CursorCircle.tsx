// "use client";

// import React, { useEffect, useState } from "react";

// const CursorCircle: React.FC = () => {
//   const hoverImage = ".hover-image";
//   const [position, setPosition] = useState({ x: 0, y: 0 });
//   const [cursorStyle, setCursorStyle] = useState({
//     isHoveringLink: false,
//     cursorImage: null as string | null,
//     size: 40, // Taille par défaut du curseur
//   });

//   useEffect(() => {
//     const handleMouseMove = (event: MouseEvent) => {
//       setPosition({ x: event.clientX, y: event.clientY });
//     };

//     const handleMouseOver = (event: MouseEvent) => {
//       const target = event.target as HTMLElement;

//       // Vérifie si l'élément est un lien ou une image spécifique
//       if (target.closest("Image")) {
//         setCursorStyle((prev) => ({
//           ...prev,
//           isHoveringLink: true,
//           cursorImage: "/images/sssb.webp", // Pas d'image spécifique pour les liens
//           size: 90, // Taille plus grande pour les liens
//         }));
//       } else if (target.closest(".hover-image")) {
//         setCursorStyle((prev) => ({
//           ...prev,
//           isHoveringLink: true,
//           cursorImage: "/images/contact-S.webp", // Image spécifique pour l'image survolée
//           size: 300, // Taille plus grande pour l'image
//         }));
//       } else if (target.closest(".hover-cards")) {
//         setCursorStyle((prev) => ({
//           ...prev,
//           isHoveringLink: true,
//           cursorImage: "/images/sssb.webp", // Image spécifique pour l'image survolée
//           size: 100, // Taille plus grande pour l'image
//         }));
//       }
//     };

//     const handleMouseOut = (event: MouseEvent) => {
//       const target = event.target as HTMLElement;

//       // Réinitialise le curseur lorsque la souris quitte un lien ou une image
//       if (
//         target.closest("Image") ||
//         target.closest(".hover-image") ||
//         target.closest(".hover-cards")
//       ) {
//         setCursorStyle((prev) => ({
//           ...prev,
//           isHoveringLink: false,
//           cursorImage: null,
//           size: 40, // Taille par défaut
//         }));
//       }
//     };

//     const handleClick = (event: MouseEvent) => {
//       const target = event.target as HTMLElement;

//       // Réinitialise le curseur lorsque vous cliquez sur un élément avec la classe .hover-image
//       if (target.closest(".hover-image") || target.closest(".hover-cards")) {
//         setCursorStyle({
//           isHoveringLink: false,
//           cursorImage: null,
//           size: 40, // Taille par défaut
//         });
//       }
//     };

//     window.addEventListener("mousemove", handleMouseMove);
//     window.addEventListener("mouseover", handleMouseOver);
//     window.addEventListener("mouseout", handleMouseOut);
//     window.addEventListener("click", handleClick);

//     return () => {
//       window.removeEventListener("mousemove", handleMouseMove);
//       window.removeEventListener("mouseover", handleMouseOver);
//       window.removeEventListener("mouseout", handleMouseOut);
//       window.removeEventListener("click", handleClick);
//     };
//   }, []);

//   return (
//     <div
//       className={`cursor-circle ${
//         cursorStyle.isHoveringLink ? "hovering-link" : ""
//       } ${hoverImage && "border-none"}`}
//       style={{
//         left: `${position.x}px`,
//         top: `${position.y}px`,
//         width: `${cursorStyle.size}px`,
//         height: `${cursorStyle.size}px`,
//         backgroundImage: cursorStyle.cursorImage
//           ? `url(${cursorStyle.cursorImage})`
//           : "none",
//         // border: cursorStyle.cursorImage ? "2px solid black" : "2px solid #fff",
        
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//         backgroundColor: cursorStyle.cursorImage ? "transparent" : "",
//       }}
//     />
//   );
// };

// export default CursorCircle;


"use client";

import React, { useEffect, useState, useRef } from "react";

const CursorCircle: React.FC = () => {
  const hoverImage = ".hover-image";
  const [cursorStyle, setCursorStyle] = useState({
    isHoveringLink: false,
    cursorImage: null as string | null,
    size: 40, // Taille par défaut du curseur
  });

  const mousePosition = useRef({ x: 0, y: 0 }); // Position réelle de la souris
  const circlePosition = useRef({ x: 0, y: 0 }); // Position interpolée du cercle
  const [position, setPosition] = useState({ x: 0, y: 0 }); // État pour rendre la position
  const animationFrameId = useRef<number | null>(null); // Stocke l'identifiant de requestAnimationFrame

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      mousePosition.current = { x: event.clientX, y: event.clientY };
    };

    const handleMouseOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      if (target.closest("Image")) {
        setCursorStyle((prev) => ({
          ...prev,
          isHoveringLink: true,
          cursorImage: "/images/sssb.webp",
          size: 90,
        }));
      } else if (target.closest(".hover-image")) {
        setCursorStyle((prev) => ({
          ...prev,
          isHoveringLink: true,
          cursorImage: "/images/contact-S.webp",
          size: 300,
        }));
      } else if (target.closest(".hover-cards")) {
        setCursorStyle((prev) => ({
          ...prev,
          isHoveringLink: true,
          cursorImage: "/images/sssb.webp",
          size: 100,
        }));
      }
    };

    const handleMouseOut = (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      if (
        target.closest("Image") ||
        target.closest(".hover-image") ||
        target.closest(".hover-cards")
      ) {
        setCursorStyle((prev) => ({
          ...prev,
          isHoveringLink: false,
          cursorImage: null,
          size: 40,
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
  }, []);

  useEffect(() => {
    const animate = () => {
      // Interpolation pour lisser le mouvement
      const distanceX = mousePosition.current.x - circlePosition.current.x;
      const distanceY = mousePosition.current.y - circlePosition.current.y;

      // Ajoutez un facteur pour éloigner le cercle en mouvement
      const factor = 0.1; // Contrôle la vitesse de suivi
      circlePosition.current.x += distanceX * factor;
      circlePosition.current.y += distanceY * factor;

      // Met à jour la position du cercle
      setPosition({
        x: circlePosition.current.x,
        y: circlePosition.current.y,
      });

      // Stocke l'identifiant de l'animation
      animationFrameId.current = requestAnimationFrame(animate);
    };

    animate(); // Démarre l'animation

    return () => {
      // Annule l'animation lors du nettoyage
      if (animationFrameId.current !== null) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, []);

  return (
    <div
      className={`cursor-circle ${
        cursorStyle.isHoveringLink ? "hovering-link" : ""
      } ${hoverImage && "border-none"}`}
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
        backgroundColor: cursorStyle.cursorImage ? "transparent" : "",
      }}
    />
  );
};

export default CursorCircle;