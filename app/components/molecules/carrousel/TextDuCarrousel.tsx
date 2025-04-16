'use client';
import { useState } from "react";

interface TextDuCarrouselProps {
  text: string;
  className?: string;
  classNameText?: string;
}

const TextDuCarrousel: React.FC<TextDuCarrouselProps> = ({ text, className, classNameText }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className={className}>
      <p
        className={`text-white text-lg md:text-xl 2xl:text-2xl px-10 w-full text-center font-ubuntu ${classNameText} ${
          isExpanded ? "" : " line-clamp-5"
        }`}
      >
        {text}
      </p>
      <div className="mt-2">
        {!isExpanded ? (
          <button
            onClick={() => setIsExpanded(true)}
            className="text-sky-800 font-bold underline"
          >
            Lire plus
          </button>
        ) : (
          <button
            onClick={() => setIsExpanded(false)}
            className="text-sky-800 font-bold underline"
          >
            Lire moins
          </button>
        )}
      </div>
    </section>
  );
};

export default TextDuCarrousel;