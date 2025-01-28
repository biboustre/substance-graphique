import React from "react";

interface TextSlideProps {
  text: string;
}

const TextSlide: React.FC<TextSlideProps> = ({ text }) => (
    <p className="text-white text-2xl">{text}</p>
);

export default TextSlide;