"use client";

// import Image from "next/image";
import React, { useRef, useState } from "react";
import { useCursor } from "@/app/contexts/CursorContext";
import data from "@/app/data/datas";
import TitleMain from "../../atoms/titles/TitleMain";
import { motion, useAnimation } from "framer-motion";
import useScrollAnimation from "@/app/hooks/use-Scroll-Animation";
import Link from "next/link";
import ScrollingText from "@/app/features/ScrollingText";
import { usePathname } from "next/navigation";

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
  const [showScrollingText, setShowScrollingText] = useState(false);
  const { resetCursor } = useCursor(); // Utilisation du contexte

  const controls = useAnimation();
  const sectionRef = useRef<HTMLDivElement>(null);

  useScrollAnimation(sectionRef, controls);

  const pathname = usePathname();
  const isAptitudePage = pathname === "/aptitudes";

  return (
    <section
      ref={sectionRef}
      className={
        isAptitudePage
          ? "bg-none"
          : `relative h-auto bg-black parallaxe2 ${className}`
      }
      style={{
        backgroundImage: isAptitudePage ? "none" : `url('${bgSrc}')`,
      }}
    >
      <motion.section
        ref={sectionRef}
        initial={{ y: 100 }}
        animate={controls}
        style={{ willChange: "transform" }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
        className="flex flex-col items-center justify-center pt-24 pb-20"
      >
        <Link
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
            onMouseEnter={() => setShowScrollingText(true)}
            onMouseLeave={() => setShowScrollingText(false)}
            className={`relative max-w-[700px] h-[400px] overflow-hidden hover-image ${classContent}`} // Ajout de la classe hover-image
          >
            <section className=" text-center flex flex-col items-center justify-center h-full gap-7">
              <TitleMain
                title={data.qrCode.liberezPotentielProjet.title}
                className={`text-white px-2 sm:px-0 text-[40px] w-[310px] md:w-full  duration-500 ease-in-out ${
                  showScrollingText
                    ? "opacity-0 duration-300 mb-20"
                    : "opacity-100"
                } `}
              />
              <p className="text-white text-xl xl:text-2xl font-montserrat">
                {data.qrCode.liberezPotentielProjet.text}
              </p>
            </section>

            <section
              className={`absolute inset-0 flex items-center justify-center text-xl transition-all duration-500 ease-in-out transform ${
                showScrollingText
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-90"
              }`}
            >
              {/* <div className="relative z-20 w-full flex justify-center">
                <ScrollingText text="- le laboratoire créatif substance graphique" />
              </div> */}
              <ScrollingText text="- le laboratoire créatif substance graphique" />
            </section>
          </section>
        </Link>
      </motion.section>
    </section>
  );
}

export default LiberezPotentielProjet;
