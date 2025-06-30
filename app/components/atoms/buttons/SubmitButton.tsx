import React from "react";

interface SubmitButtonProps {
  text: string;
  className?: string;
}

const SubmitButton: React.FC<SubmitButtonProps> = ({ text, className }) => (
  <section className="flex justify-center items-center md:justify-start">
    <button
      type="submit"
      className={`rounded-full max-w-64 py-3 text-xl w-[150px]  font-medium  text-white font-bigNoodle tracking-widest border hover:bg-white hover:text-black transition duration-300 ease-in-out ${className}`}
    >
      {text}
    </button>
  </section>
);

export default SubmitButton;
