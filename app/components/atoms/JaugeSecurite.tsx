import React from "react";

interface JaugeSecuriteProps {
  text: string;
  pourcentage: string;
  className?: string,
}

const JaugeSecurite: React.FC<JaugeSecuriteProps> = ({ text, pourcentage, className }) => {
  return (
    <section className={`flex justify-between items-center bg-fuchsia-400/30 rounded-full w-[90%] px-4 py-3 md:w-96 ${className}`}>
      <section>
        <button>
          
        </button>
        <span className="font-bold uppercase font-bigNoodle text-2xl text-center tracking-wider">
        {text}
      </span>
      </section>
      
      <span className="opacity-70">{pourcentage}</span>
    </section>
  );
};

export default JaugeSecurite;
