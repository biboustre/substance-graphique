// 'use client';

// import { useState } from "react";

// const Banner = () => {
//   const [isHidden, setIsHidden] = useState(false);

//   const handleClick = () => {
//     setIsHidden(true);
//     document.getElementById("target-section")?.scrollIntoView({
//       behavior: "smooth",
//     });
//   };

//   return (
//     <div className="relative h-screen bg-blue-500 z-0">
//       <h1 className="text-white text-4xl font-bold text-center pt-20">
//         Bienvenue sur ma bannière
//       </h1>
//       <button
//         onClick={handleClick}
//         className={`absolute bottom-10 left-10 w-16 h-16 bg-red-500 text-white rounded-full shadow-lg transition-transform duration-500 ${
//           isHidden ? "-translate-x-full opacity-0" : "translate-x-0 opacity-100"
//         }`}
//       >
//         ↓
//       </button>
//       <div
//         id="target-section"
//         className="h-screen bg-green-500 flex items-center justify-center"
//       >
//         <h2 className="text-white text-2xl">Section cible</h2>
//       </div>
//     </div>
//   );
// };

// export default Banner;
