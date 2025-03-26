'use client';

import React, { createContext, useContext, useState } from "react";

interface CursorContextProps {
  cursorImage: string | null;
  setCursorImage: (image: string | null) => void;
}

const CursorContext = createContext<CursorContextProps | undefined>(undefined);

export const CursorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cursorImage, setCursorImage] = useState<string | null>(null);

  return (
    <CursorContext.Provider value={{ cursorImage, setCursorImage }}>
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