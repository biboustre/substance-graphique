// "use client";
// import { useState, useRef } from "react";
// import { FaChevronUp, FaChevronDown } from "react-icons/fa";

// interface TextDuCarrouselProps {
//   text: string;
//   className?: string;
//   classNameText?: string;
// }

// function splitQuoteSimple(text: string) {
//   const lastQuote = Math.max(
//     text.lastIndexOf("»"),
//     text.lastIndexOf("”"),
//     text.lastIndexOf('"')
//   );
//   if (lastQuote !== -1) {
//     return {
//       quote: text.slice(0, lastQuote + 1),
//       author: text.slice(lastQuote + 1).trim(),
//     };
//   }
//   return { quote: text, author: "" };
// }

// const TextDuCarrousel: React.FC<TextDuCarrouselProps> = ({
//   text,
//   className,
//   classNameText,
// }) => {
//   const [isExpanded, setIsExpanded] = useState(false);
//   const { quote, author } = splitQuoteSimple(text);
//   const ref = useRef<HTMLParagraphElement>(null);

//   // Hauteur fermée (ajuste selon le rendu souhaité)
//   const closedHeight = 145;

//   return (
//     <section className={`${className} duration-300 ease-in-out`}>
//       <p
//         ref={ref}
//         style={{
//           maxHeight: isExpanded
//             ? ref.current?.scrollHeight
//               ? ref.current.scrollHeight + "px"
//               : "1000px"
//             : closedHeight + "px",
//           overflow: "hidden",
//           transition: "max-height 0.5s cubic-bezier(0.4,0,0.2,1)",
//         }}
//         className={`text-white text-lg md:text-xl 2xl:text-2xl px-10 w-full text-center  ${classNameText}`}
//       >
//         <span className="font-ubuntu">{quote}</span>
//         {author && <span className=" block mt- text-zinc-600 text-lg">{author}</span>}
//       </p>
//       <div className="mt-2 flex justify-center">
//         {!isExpanded ? (
//           <button
//             onClick={() => setIsExpanded(true)}
//             className="text-zinc-500 font-bold underline duration-300 ease-in-out"
//           >
//             <FaChevronDown />
//           </button>
//         ) : (
//           <button
//             onClick={() => setIsExpanded(false)}
//             className="text-zinc-500 font-bold underline duration-300 ease-in-out"
//           >
//             <FaChevronUp />
//           </button>
//         )}
//       </div>
//     </section>
//   );
// };

// export default TextDuCarrousel;

"use client";
import { FC, useState } from "react";

interface TextDuCarrouselProps {
  text: string;
  className?: string;
  classNameText?: string;
}

function splitQuoteSimple(text: string) {
  const lastQuote = Math.max(
    text.lastIndexOf("»"),
    text.lastIndexOf("”"),
    text.lastIndexOf('"')
  );
  if (lastQuote !== -1) {
    return {
      quote: text.slice(0, lastQuote + 1),
      author: text.slice(lastQuote + 1).trim(),
    };
  }
  return { quote: text, author: "" };
}

const TextDuCarrousel: FC<TextDuCarrouselProps> = ({
  text,
  className,
  classNameText,
}) => {
  const { quote, author } = splitQuoteSimple(text);
  const [isZoomed, setIsZoomed] = useState<boolean>(true);

  return (
    <section
      className={`${className} duration-300 ease-in-out`}
      onMouseDown={() => setIsZoomed(false)}
      onMouseUp={() => setIsZoomed(true)}
      onMouseLeave={() => setIsZoomed(true)}
      style={{
        cursor: "pointer",
        transition:
          "transform 0.4s cubic-bezier(0.4,0,0.2,1), opacity 0.4s cubic-bezier(0.4,0,0.2,1)",
        transform: isZoomed ? "scale(1)" : "scale(0.9)",
        opacity: isZoomed ? 1 : 0.7,
      }}
    >
      <p
        className={`text-white text-lg md:text-xl 2xl:text-2xl px-10 w-full text-center ${classNameText}`}
        style={{ maxHeight: "none", overflow: "visible" }}
      >
        <span className="font-ubuntu">{quote}</span>
        {author && (
          <span className="block mt- text-zinc-600 text-lg">{author}</span>
        )}
      </p>
    </section>
  );
};

export default TextDuCarrousel;