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
      callback(); 
    }, 2000); 
  },
  hideCurtain: () => set({ isVisible: false }),
}));
