"use client";

// import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { useCursor } from "@/app/contexts/CursorContext";
import data from "@/app/data/datas";
import TitleMain from "../../atoms/titles/TitleMain";
import { motion, useAnimation } from "framer-motion";
import useScrollAnimation from "@/app/hooks/use-Scroll-Animation";
import ScrollingText from "@/app/features/ScrollingText";
import { usePathname } from "next/navigation";
import AnimatedLink from "../AnimatedLink";

interface LiberezPotentielProjetProps {
  bgSrc: string;
  className?: string;
  classContent?: string;
}

function LiberezPotentielProjet({
  bgSrc,
  className,
  classContent,
}: LiberezPotentielProjetProps) {
  // const [showScrollingText, setShowScrollingText] = useState(false);
  const { isHoveringHoverImage, setIsHoveringHoverImage, resetCursor } =
    useCursor();
  // const { resetCursor } = useCursor(); // Utilisation du contexte
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 500);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useScrollAnimation(sectionRef, controls);

  const pathname = usePathname();
  const isAptitudePage = pathname === "/aptitudes";

  useEffect(() => {
  if (!sectionRef.current) return;
  const onScroll = () => {
    const rect = sectionRef.current!.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom > 0;
    if (inView) {
      controls.start(isAptitudePage ? { x: 0, opacity: 1 } : { y: 0, opacity: 1 });
    }
  };
  window.addEventListener("scroll", onScroll);
  onScroll();
  return () => window.removeEventListener("scroll", onScroll);
}, [controls, isAptitudePage]);

  return (
    <section
      ref={sectionRef}
      className={
        isAptitudePage
          ? "bg-none"
          : `relative h-auto bg-black ${!isMobile ? "parallaxe2" : ""} ${
              className || ""
            }`
      }
      style={{
        backgroundImage: isAptitudePage ? "none" : `url('${bgSrc}')`,
        backgroundAttachment: !isMobile ? "fixed" : "scroll",
        backgroundSize: !isMobile ? "cover" : "contain",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        minHeight: isMobile ? "300px" : undefined, // optionnel, pour éviter un trop petit bloc sur mobile
      }}
    >
      <motion.section
        // ref={sectionRef}
        initial={
          isAptitudePage ? { x: 100 } : { y: 100 }
        }
        animate={controls}
        style={{ willChange: "transform" }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
        className="flex flex-col items-center justify-center pt-24 pb-20"
      >
        <AnimatedLink
          href="/contact"
          onClick={(e) => {
            e.preventDefault(); // Empeche la navigation immédiate
            resetCursor(); // Réinitialise le curseur
            setTimeout(() => {
              window.location.href = "/contact"; // Redirige après un court délai
            }, 100); // Délai de 100ms pour réinitialiser le curseur
          }}
        >
          <section
            // ...
            onMouseEnter={() => setIsHoveringHoverImage(true)}
            onMouseLeave={() => setIsHoveringHoverImage(false)}
            className={`relative max-w-[700px] h-[400px] overflow-hidden hover-image ${classContent}`}
          >
            <section className="text-center flex flex-col items-center justify-center h-full gap-7">
              <TitleMain
                title={data.qrCode.liberezPotentielProjet.title}
                className={`text-white px-2 sm:px-0 text-[40px] w-[310px] md:w-full  duration-500 ease-in-out ${
                  isHoveringHoverImage
                    ? "opacity-0 duration-300 mb-20"
                    : "opacity-100"
                } `}
              />
              <p className="text-white text-xl xl:text-2xl font-montserrat">
                {data.qrCode.liberezPotentielProjet.text}
              </p>
            </section>

            <section
              className={`absolute z-30 inset-0 flex items-center justify-center text-xl transition-all duration-500 ease-in-out transform ${
                isHoveringHoverImage
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-90"
              }`}
            >
              <ScrollingText
                className="z-20"
                text="- le laboratoire créatif substance graphique"
              />
            </section>
          </section>
        </AnimatedLink>
      </motion.section>
    </section>
  );
}

export default LiberezPotentielProjet;
