

// import React, { useRef, useEffect, useState } from "react";
// import { motion, useAnimation, useInView } from "framer-motion";

// interface JaugeSecuriteProps {
//   text: string;
//   pourcentage: string;
//   pourcentageNum: number;
//   className?: string;
//   index?: number;
// }

// const JaugeSecurite: React.FC<JaugeSecuriteProps> = ({
//   text,
//   pourcentage,
//   pourcentageNum,
//   className,
//   index,
// }) => {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { amount: 0.7 }); // 70% visible pour trigger
//   const controls = useAnimation();
//   const [hasAnimated, setHasAnimated] = useState(false);

//   useEffect(() => {
//     if (isInView) {
//       controls.start({ width: `${pourcentageNum}%` });
//       setHasAnimated(true);
//     } else if (hasAnimated) {
//       // Quand on quitte la vue après être déjà passé une fois
//       controls.start({ width: "50%" });
//     }
//   }, [isInView, controls, pourcentageNum, hasAnimated]);

//   return (
//     <section
//       ref={ref}
//       className={`flex relative justify-between items-center bg-violet-600/5 rounded-full w-[90%] sm:w-1/2 px-4 py-2 overflow-hidden ${className}`}
//     >
//       {/* Barre de remplissage animée */}
//       <motion.div
//         className="absolute left-0 top-1/2 -translate-y-1/2 h-full w-full rounded-full bg-purple-700/50 z-0"
//         initial={{ width: "50%" }}
//         animate={controls}
//         transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
//         style={{ maxWidth: "100%" }}
//       />
//       <section className="relative w-full">
//         <span className="font-bold uppercase font-bigNoodle text-xl text-center tracking-wider lg:text-4xl relative z-10">
//           {text}
//         </span>
//       </section>
//       {(index !== 5 && index !== 6) && (
//         <span className="opacity-70 lg:text-xl relative z-10">{pourcentage}</span>
//       )}
//     </section>
//   );
// };

// export default JaugeSecurite;

import React, { useRef, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";

interface JaugeSecuriteProps {
  text: string;
  pourcentage: string;
  pourcentageNum: number;
  className?: string;
  index?: number;
}

const JaugeSecurite: React.FC<JaugeSecuriteProps> = ({
  text,
  pourcentage,
  pourcentageNum,
  className,
  index,
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.7 });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      const delay = (index ?? 0) * 0.02; // 0 pour la première, progressif pour les autres
      controls.start({ width: "70%", transition: { duration: 0.3, delay } })
        .then(() => {
          controls.start({ width: `${pourcentageNum}%`, transition: { duration: 0.7, delay: 0 } });
        });
    }
  }, [isInView, controls, pourcentageNum, index]);

  return (
    <section
      ref={ref}
      className={`flex relative justify-between items-center bg-violet-600/5 rounded-full w-[90%] sm:w-1/2 px-4 py-2 overflow-hidden ${className}`}
    >
      <motion.div
        className="absolute left-0 top-1/2 -translate-y-1/2 h-full w-full rounded-full bg-purple-700/50 z-0"
        initial={{ width: "70%" }}
        animate={controls}
        style={{ maxWidth: "100%" }}
      />
      <section className="relative w-full">
        <span className="font-bold uppercase font-bigNoodle text-xl text-center tracking-wider lg:text-4xl relative z-10">
          {text}
        </span>
      </section>
      {(index !== 5 && index !== 6) && (
        <span className="opacity-70 lg:text-xl relative z-10">{pourcentage}</span>
      )}
    </section>
  );
};

export default JaugeSecurite;