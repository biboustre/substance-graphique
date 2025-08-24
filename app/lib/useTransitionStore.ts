import { create } from "zustand";

interface TransitionStore {
  isVisible: boolean;
  showCurtain: (callback: () => void) => void;
  hideCurtain: () => void;
}

export const useTransitionStore = create<TransitionStore>((set) => ({
  isVisible: false,
  showCurtain: (callback) => {
    set({ isVisible: true });
    setTimeout(() => {
      callback(); // Changement de route
    }, 2000); // même durée que l'animation d'entrée
  },
  hideCurtain: () => set({ isVisible: false }),
}));
