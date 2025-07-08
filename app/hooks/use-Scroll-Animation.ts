// import { useEffect, RefObject, useState } from "react";
// import { AnimationControls } from "framer-motion";

// const useScrollAnimation = (ref: RefObject<HTMLDivElement | null>, controls: AnimationControls) => {
//   const [prevScrollY, setPrevScrollY] = useState(0);

//   useEffect(() => {
//     const currentRef = ref.current;
//     if (!currentRef) return;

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
//           controls.start({ y: 0, opacity: 1, transition: { type: "spring", stiffness: 50, damping: 20 } }); // Réinitialiser la position à 0 lorsqu'elle est visible
//         } else {
//           window.removeEventListener("scroll", handleScroll);
//           controls.start({ y: 200, opacity: 0, transition: { type: "spring", stiffness: 50, damping: 20 } }); // Initialiser la position en bas lorsqu'elle n'est pas visible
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

const useScrollAnimation = (
  ref: RefObject<HTMLDivElement | null>,
  controls: AnimationControls
) => {
  const [prevScrollY, setPrevScrollY] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);

  useEffect(() => {
    if (!isMounted) return;
    const currentRef = ref.current;
    if (!currentRef) return;

    const handleScroll = () => {
      if (currentRef) {
        const rect = currentRef.getBoundingClientRect();
        const offset = window.scrollY - rect.top;
        const maxOffset = rect.height - 50;
        const y = Math.min(offset * 0, maxOffset * 0);

        if (window.scrollY > prevScrollY) {
          controls.start({
            y: -y,
            transition: { type: "spring", stiffness: 50, damping: 20 },
          });
        }

        setPrevScrollY(window.scrollY);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          window.addEventListener("scroll", handleScroll);
          if (currentRef) {
            controls.start({
              y: 0,
              opacity: 1,
              transition: { type: "spring", stiffness: 50, damping: 20 },
            });
          }
        } else {
          window.removeEventListener("scroll", handleScroll);
          if (currentRef) {
            controls.start({
              y: 200,
              opacity: 0,
              transition: { type: "spring", stiffness: 50, damping: 20 },
            });
          }
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(currentRef);

    return () => {
      observer.unobserve(currentRef);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [ref, controls, prevScrollY, isMounted]);

  useEffect(() => {
    if (isMounted && ref.current) {
      controls.start({
        y: 0,
        transition: { type: "spring", stiffness: 50, damping: 20 },
      });
    }
  }, [controls, ref, isMounted]);

  return null;
};

export default useScrollAnimation;