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