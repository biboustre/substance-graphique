import { useEffect, RefObject } from "react";
import { AnimationControls } from "framer-motion";

const useScrollAnimation = (ref: RefObject<HTMLDivElement | null>, controls: AnimationControls) => {
  useEffect(() => {
    const currentRef = ref.current;

    const handleScroll = () => {
      if (currentRef) {
        const rect = currentRef.getBoundingClientRect();
        const offset = window.scrollY - rect.top;
        const maxOffset = rect.height - 50; // Limite de déplacement à 50px avant la fin de la section
        const y = Math.min(offset * 0, maxOffset * 0); // Limite le déplacement
        controls.start({ y: -y }); // Défilement vers le haut
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          window.addEventListener("scroll", handleScroll);
          controls.start({ y: 0 }); // Réinitialiser la position à 0 lorsqu'elle est visible
        } else {
          window.removeEventListener("scroll", handleScroll);
          controls.start({ y: 100 }); // Initialiser la position en bas lorsqu'elle n'est pas visible
        }
      },
      { threshold: 0.1 }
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
  }, [ref, controls]);
};

export default useScrollAnimation;