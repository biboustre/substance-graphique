// 'use client';

// import React, { createContext, useContext, useState } from "react";

// interface CursorContextProps {
//   cursorImage: string | null;
//   setCursorImage: (image: string | null) => void;
// }

// const CursorContext = createContext<CursorContextProps | undefined>(undefined);

// export const CursorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const [cursorImage, setCursorImage] = useState<string | null>(null);

//   return (
//     <CursorContext.Provider value={{ cursorImage, setCursorImage }}>
//       {children}
//     </CursorContext.Provider>
//   );
// };

// export const useCursor = () => {
//   const context = useContext(CursorContext);
//   if (!context) {
//     throw new Error("useCursor must be used within a CursorProvider");
//   }
//   return context;
// };

'use client';

import React, { createContext, useContext, useState } from "react";

interface CursorContextProps {
  cursorImage: string | null;
  setCursorImage: (image: string | null) => void;
  resetCursor: () => void; // Ajout de la fonction resetCursor
}

const CursorContext = createContext<CursorContextProps | undefined>(undefined);

export const CursorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cursorImage, setCursorImage] = useState<string | null>(null);

  // Fonction pour réinitialiser le curseur
  const resetCursor = () => {
    setCursorImage(null); // Réinitialise l'image du curseur à null
  };

  return (
    <CursorContext.Provider value={{ cursorImage, setCursorImage, resetCursor }}>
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