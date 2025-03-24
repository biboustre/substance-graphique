"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Loading from "../../molecules/loading/loading"; // Importez votre composant de chargement

export default function GlobalLoading({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLoading, setIsLoading] = useState(false); //mettre true si ne marche pas plustard lors du dev
  const pathname = usePathname();

  useEffect(() => {
    setIsLoading(true); // Afficher le chargement

    const timer = setTimeout(() => {
      setIsLoading(false); // Masquer le chargement après 1 secondes
    }, 1200); // Délai de 1 secondes

    // Nettoyer le timer
    return () => clearTimeout(timer);
  }, [pathname]); // Déclencher l'effet à chaque changement de route

  return (
    <>
      {isLoading ? <Loading /> : children}{" "}
    </>
  );
}
