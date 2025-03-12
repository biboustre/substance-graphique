import React from 'react';

interface TextWithLineBreaksProps {
  text: string;
  className?: string;
}

const TextWithLineBreaks: React.FC<TextWithLineBreaksProps> = ({ text, className }) => {
  return (
    <>
      {text.split('\n').map((line, index) => (
        <p className={`${className}`} key={index}>{line}</p>
      ))}
    </>
  );
};

export default TextWithLineBreaks;