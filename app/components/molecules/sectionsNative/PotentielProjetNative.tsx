"use client";

import Image from "next/image";
import React, { useRef, useState, useEffect } from "react";
// import useScrollAnimation from "@/app/hooks/use-Scroll-Animation";
import Btn from "../../atoms/buttons/Btn";
import {motion} from "framer-motion";

interface PotentielProjetNativeProps {
  text: string;
  href?: string;
  textLien?: string;
  classTitle?: string;
}

function PotentielProjetNative({
  text,
  classTitle,
}: PotentielProjetNativeProps) {
  const sectionRef = useRef<HTMLDivElement>(null); // Référence à la section principale pour détecter sa position dans le viewport
  const [translateY, setTranslateY] = useState(0); // État pour contrôler la position verticale de l'image d'arrière-plan
  const [bouleY, setBouleY] = useState(0);
  const bouleStart = 1000; // Plus la valeur est grande, plus la boule part de bas
  // useScrollAnimation(sectionRef, controls); // Hook personnalisé pour synchroniser les animations avec le défilement

  const bgSrc2 = "/images/background-immeuble.webp"; // Image d'arrière-plan au premier plan
  const bgSrc = "/images/illustration-paralax3.webp"; // Image d'arrière-plan principal
  const imgSrc = "/images/New-images-&-mobile/boule-substance.webp"; // Image de la boule de peinture

  // Gestionnaire de défilement pour ajuster la position de l'image d'arrière-plan
  useEffect(() => {
    // const handleScroll = () => {
    //   if (sectionRef.current) {
    //     const rect = sectionRef.current.getBoundingClientRect(); // Récupère la position de la section par rapport au viewport
    //     const windowHeight = window.innerHeight; // Hauteur de la fenêtre visible

    //     // Si la section est visible dans la fenêtre
    //     if (rect.top < windowHeight && rect.bottom > 0) {
    //       const progress =
    //         1 - Math.min(Math.max(rect.top / windowHeight, 0), 1); // Calcule la progression de la section dans le viewport (entre 0 et 1)
    //       setTranslateY((1 - progress) * 30); // Ajuste la position verticale de l'image en fonction de la progression

    //       // Parallax pour la boule de peinture (ajuste le facteur pour l'effet)
    //       setBouleY((1 - progress) * 100); // 100 = amplitude, ajuste selon besoin
    //     }
    //   }
    // };

    const handleScroll = () => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        // Progression de la section dans le viewport (0 = en bas, 1 = en haut)
        const progress = 1 - Math.min(Math.max(rect.top / windowHeight, 0), 1);

        setTranslateY((1 - progress) * 30);

        // La boule commence à 90% de visibilité
        if (progress > 0.1) {
          const bouleProgress = (progress - 0.1) / 0.9;
          setBouleY(bouleStart - bouleProgress * bouleStart); // Utilise bouleStart ici
        } else {
          setBouleY(bouleStart); // Et ici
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
      className="relative h-[80vh] sm:h-screen w-full overflow-hidden"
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
            className="object-cover absolute inset-0 -z-10 object-[26%] xl:object-[0%]   scale-125 "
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
        <motion.h1
          className={`uppercase text-white text-5xl xl:text-[70px]  text-center ${classTitle}`}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.05 }}
        >
          {text}
        </motion.h1>
        <motion.section
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.18 }}
        >
          <Btn
            href="contact"
            className="text-3xl tracking-widest  px-7 py-2 text-white  "
          >
            CONTACT
          </Btn>
        </motion.section>
        {/* Image de la boule de peinture */}
        <figure
          style={{
            position: "relative",
            top: bouleY, // géré par le scroll
            willChange: "top, opacity",
            zIndex: 30,
            width: "100%",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Image
            style={{
              transform: `translateY(-100%%)`, // Applique une translation verticale en fonction du défilement
              willChange: "transform", // Optimisation des performances pour les transformations
            }}
            src={imgSrc}
            alt="Image"
            quality={100}
            loading="lazy"
            width={1000}
            height={1000}
            className="h-[250px] absolute -bottom-[400px] sm:-bottom-[500px] md:-bottom-[550px] lg:-bottom-[570px] w-[350px] md:h-[400px] md:w-[580px] object-cover"
          />
        </figure>
      </section>
    </section>
  );
}

export default PotentielProjetNative;
