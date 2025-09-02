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