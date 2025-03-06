// import { useEffect, RefObject, useState } from "react";
// import { AnimationControls } from "framer-motion";

// const useScrollAnimation = (ref: RefObject<HTMLDivElement | null>, controls: AnimationControls) => {
//   const [prevScrollY, setPrevScrollY] = useState(0);

//   useEffect(() => {
//     const currentRef = ref.current;

//     const handleScroll = () => {
//       if (currentRef) {
//         const rect = currentRef.getBoundingClientRect();
//         const offset = window.scrollY - rect.top;
//         const maxOffset = rect.height - 50; // Limite de déplacement à 50px avant la fin de la section
//         const y = Math.min(offset * 0, maxOffset * 0); // Limite le déplacement

//         // Vérifier la direction du défilement
//         if (window.scrollY > prevScrollY) {
//           controls.start({ y: -y, transition: { type: "spring", stiffness: 50, damping: 20 } }); // Défilement vers le haut
//         }

//         setPrevScrollY(window.scrollY);
//       }
//     };

//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           window.addEventListener("scroll", handleScroll);
//           controls.start({ y: 0, transition: { type: "spring", stiffness: 50, damping: 20 } }); // Réinitialiser la position à 0 lorsqu'elle est visible
//         } else {
//           window.removeEventListener("scroll", handleScroll);
//           controls.start({ y: 200, transition: { type: "spring", stiffness: 50, damping: 20 } }); // Initialiser la position en bas lorsqu'elle n'est pas visible
//         }
//       },
//       { threshold: 0.5 } // Déclenche l'animation lorsque 50% de la section est visible
//     );

//     if (currentRef) {
//       observer.observe(currentRef);
//     }

//     return () => {
//       if (currentRef) {
//         observer.unobserve(currentRef);
//       }
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, [ref, controls, prevScrollY]);

//   useEffect(() => {
//     controls.start({ y: 0, transition: { type: "spring", stiffness: 50, damping: 20 } });
//   }, [controls]);

//   return null;
// };

// export default useScrollAnimation;

import { useEffect, RefObject, useState } from "react";
import { AnimationControls } from "framer-motion";

const useScrollAnimation = (ref: RefObject<HTMLDivElement | null>, controls: AnimationControls) => {
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const currentRef = ref.current;

    const handleScroll = () => {
      if (currentRef) {
        const rect = currentRef.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 2 && !hasAnimated) {
          controls.start({ y: 0, opacity: 1, transition: { type: "spring", stiffness: 50, damping: 20 } });
          setHasAnimated(true);
        }
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          window.addEventListener("scroll", handleScroll);
          handleScroll(); // Vérifier immédiatement si l'animation doit être déclenchée
        } else {
          window.removeEventListener("scroll", handleScroll);
        }
      },
      { threshold: 0.5 } // Déclenche l'animation lorsque 50% de la section est visible
    );

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
      window.removeEventListener("scroll", handleScroll);
    };
  }, [ref, controls, hasAnimated]);

  useEffect(() => {
    controls.start({ y: 200, opacity: 0, transition: { type: "spring", stiffness: 50, damping: 20 } });
  }, [controls]);

  return null;
};

export default useScrollAnimation;