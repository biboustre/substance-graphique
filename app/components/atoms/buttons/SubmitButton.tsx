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
      className={`rounded-full p-5 text-[13px] font-medium uppercase  tracking-widest bg-gradient-to-r from-purple-700 via-pink-200 to-purple-700 ${className}`}
    >
      {text}
    </button>
  </div>
);

export default SubmitButton;
