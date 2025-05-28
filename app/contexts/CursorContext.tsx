"use client";

import React, { createContext, useContext, useState } from "react";

interface CursorContextProps {
  cursorImage: string | null;
  setCursorImage: (image: string | null) => void;
  resetCursor: () => void; // Ajout de la fonction resetCursor
  isHoveringHoverImage: boolean;
  setIsHoveringHoverImage: (v: boolean) => void;
}

const CursorContext = createContext<CursorContextProps | undefined>(undefined);

export const CursorProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isHoveringHoverImage, setIsHoveringHoverImage] = useState<boolean>(false);
  const [cursorImage, setCursorImage] = useState<string | null>(null);

  // Fonction pour réinitialiser le curseur
  const resetCursor = () => {
    setCursorImage(null); // Réinitialise l'image du curseur à null
  };

  return (
    <CursorContext.Provider
      value={{
        cursorImage,
        setCursorImage,
        resetCursor,
        isHoveringHoverImage,
        setIsHoveringHoverImage,
      }}
    >
      {children}
    </CursorContext.Provider>
  );
};

export const useCursor = () => {
  const context = useContext(CursorContext);
  if (!context) {
    throw new Error("useCursor must be used within a CursorProvider");
  }
  return context;
};
