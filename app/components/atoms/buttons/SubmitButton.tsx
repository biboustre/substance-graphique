import React from "react";

interface SubmitButtonProps {
  text: string;
  className?: string;
}

const SubmitButton: React.FC<SubmitButtonProps> = ({ text, className }) => (
  <div className="text-left">
    {/* Je dois utiliser le composant btnRounded !!!!  */}
    <button
      type="submit"
      className={`rounded-full px-14 py-2 text-[28px] font-medium uppercase text-white font-bigNoodle tracking-widest bg-gradient-to-t from-purple-700 via-purple-500 to-purple-700 ${className}`}
    >
      {text}
    </button>
  </div>
);

export default SubmitButton;
