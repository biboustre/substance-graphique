"use client";

import Image from "next/image";
import React, { useRef, useState, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion"; // Importation des outils d'animation de Framer Motion
// import useScrollAnimation from "@/app/hooks/use-Scroll-Animation";
import Btn from "../../atoms/buttons/Btn";

interface PotentielProjetNativeProps {
  text: string;
  href?: string;
  textLien?: string;
}

function PotentielProjetNative({ text }: PotentielProjetNativeProps) {
  const sectionRef = useRef<HTMLDivElement>(null); // Référence à la section principale pour détecter sa position dans le viewport
  const [translateY, setTranslateY] = useState(0); // État pour contrôler la position verticale de l'image d'arrière-plan
  // const controls = useAnimation(); // Contrôleur pour démarrer ou arrêter les animations
  const imgRef = useRef<HTMLDivElement>(null); // Référence à l'image de la boule de peinture

  // useScrollAnimation(sectionRef, controls); // Hook personnalisé pour synchroniser les animations avec le défilement

  const bgSrc2 = "/images/background-immeuble.webp"; // Image d'arrière-plan au premier plan
  const bgSrc = "/images/illustration-paralax3.webp"; // Image d'arrière-plan principal
  const imgSrc = "/images/New-images-&-mobile/boule-substance.webp"; // Image de la boule de peinture

  // Variantes d'animation pour la boule de peinture
  const variantsBouleDePeinture = {
    initial: { opacity: 0, y: 250 }, // État initial : invisible et décalée de 250px vers le bas
    animate: { opacity: 1, y: 190 }, // État final : visible et remontée à 150px
  };

  const isImgInView = useInView(imgRef, { once: false }); // Détecte si la boule de peinture est visible dans le viewport

  // Gestionnaire de défilement pour ajuster la position de l'image d'arrière-plan
  useEffect(() => {
    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect(); // Récupère la position de la section par rapport au viewport
        const windowHeight = window.innerHeight; // Hauteur de la fenêtre visible

        // Si la section est visible dans la fenêtre
        if (rect.top < windowHeight && rect.bottom > 0) {
          const progress =
            1 - Math.min(Math.max(rect.top / windowHeight, 0), 1); // Calcule la progression de la section dans le viewport (entre 0 et 1)
          setTranslateY((1 - progress) * 30); // Ajuste la position verticale de l'image en fonction de la progression
        }
      }
    };

    window.addEventListener("scroll", handleScroll); // Ajoute un écouteur pour détecter le défilement
    return () => {
      window.removeEventListener("scroll", handleScroll); // Nettoie l'écouteur lors du démontage du composant
    };
  }, []);

  return (
    <section
      ref={sectionRef} // Référence pour détecter la position de la section
      className="relative h-screen w-full overflow-hidden"
    >
      {/* Image de fond */}
      <figure
        style={{ transform: "translateY(10%)", willChange: "transform" }} // Optimisation des performances pour les transformations
        className="absolute inset-0 w-full h-full"
      >
        {bgSrc && (
          <Image
            src={bgSrc}
            alt="Background Image"
            fill
            quality={100}
            loading="lazy"
            className="object-cover absolute inset-0 -z-10 object-[33%] lg:object-[7%] xl:object-[-90%] scale-125"
          />
        )}
      </figure>

      {/* Bannière avec les immeubles en premier plan */}
      {bgSrc2 && (
        <figure
          style={{
            transform: `translateY(${translateY}%)`, // Applique une translation verticale en fonction du défilement
            willChange: "transform", // Optimisation des performances pour les transformations
          }}
          className="absolute inset-0 w-full h-full z-20 "
        >
          <Image
            src={bgSrc2}
            alt="Foreground Image"
            fill
            quality={100}
            loading="lazy"
            className=" object-cover scale-125"
          />
        </figure>
      )}

      {/* Texte et bouton */}
      <section className="flex flex-col items-center justify-center gap-10 text-white h-full absolute inset-0 z-20 font-bigNoodle pb-36">
        <h1 className="uppercase text-white text-5xl xl:text-[70px] max-w-[800px] text-center">
          {text}
        </h1>
        <Btn
          href="contact"
          className="text-3xl tracking-widest border-2 rounded-full px-7 py-2 text-white hover:bg-white hover:text-black "
        >
          CONTACT
        </Btn>
      </section>

      {/* Image de la boule de peinture */}
      <motion.figure
        ref={imgRef} // Référence pour détecter si l'image est visible dans le viewport
        initial="initial" // Définit l'état initial de l'animation
        animate={isImgInView ? "animate" : "initial"} // Passe à l'état "animate" si l'image est visible, sinon revient à "initial"
        variants={variantsBouleDePeinture} // Utilise les variantes définies pour contrôler les états d'animation
        className="absolute bottom-10 w-full flex justify-center z-20"
        transition={{
          type: "spring", // Animation de type ressort
          stiffness: 50, // Rigidité du ressort (plus élevé = plus rapide)
          damping: 20, // Amortissement pour réduire les oscillations
          delay: 1.0, // Délai avant le début de l'animation
        }}
      >
        <Image
          src={imgSrc}
          alt="Image"
          quality={100}
          loading="lazy"
          width={1000}
          height={1000}
          className="h-[250px] w-[350px] lg:h-[350px] lg:w-[450px] object-cover"
        />
      </motion.figure>
    </section>
  );
}

export default PotentielProjetNative;
