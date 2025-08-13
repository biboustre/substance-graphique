// "use client";
// import { createContext, useContext, useState } from "react";
// import CurtainLoader from "@/app/features/CurtainLoader";

// type TransitionContextType = {
//   showCurtain: boolean;
//   triggerCurtain: (cb?: () => void) => void;
// };

// const TransitionContext = createContext<TransitionContextType>({
//   showCurtain: false,
//   triggerCurtain: () => {},
// });

// export function useTransition() {
//   return useContext(TransitionContext);
// }

// export function TransitionProvider({ children }: { children: React.ReactNode }) {
//   const [showCurtain, setShowCurtain] = useState(false);
//   const [onCurtainEnd, setOnCurtainEnd] = useState<null | (() => void)>(null);

//   const triggerCurtain = (cb?: () => void) => {
//     setShowCurtain(true);
//     if (cb) setOnCurtainEnd(() => cb);
//   };

//   const handleCurtainEnd = () => {
//     setShowCurtain(false);
//     if (onCurtainEnd) {
//       onCurtainEnd();
//       setOnCurtainEnd(null);
//     }
//   };

//   return (
//     <TransitionContext.Provider value={{ showCurtain, triggerCurtain }}>
//       {children}
//       <CurtainLoader show={showCurtain} onClose={handleCurtainEnd} />
//     </TransitionContext.Provider>
//   );
// }






