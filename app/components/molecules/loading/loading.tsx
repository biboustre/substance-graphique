// import Image from "next/image";
// import React from "react";

// function loading() {
//   return (
//     <figure className="absolut top-0 left-0 size-full h-screen z-90 flex justify-center items-center bg-black">
//       <Image
//         src="/images/logo/logo.webp"
//         alt="loading"
//         width={100}
//         height={100}
//         className="opacity-pulse"
//       />
//     </figure>
//   );
// }

// export default loading;

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

function Loading() {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 120 }}
      animate={{
        opacity: [0, 0.7, 1],
        y: [120, 40, 0],
        transition: {
          duration: 1,
          ease: [0.16, 1, 0.3, 1],
          opacity: { duration: 0.7, ease: "linear" },
        },
      }}
      exit={{
        opacity: 0,
        y: -100,
        transition: { duration: 0.5, ease: [0.65, 0, 0.35, 1] },
      }}
      className="absolute top-0 left-0 size-full h-screen z-90 flex justify-center items-center bg-black"
      style={{ willChange: "opacity, transform" }}
    >
      <Image
        src="/images/logo/logo.webp"
        alt="loading"
        width={100}
        height={100}
        className="opacity-pulse"
      />
    </motion.figure>
  );
}

export default Loading;
