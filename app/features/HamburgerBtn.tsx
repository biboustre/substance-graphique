import React from "react";

interface HamburgerButtonProps {
  isOpen: boolean;
  onMouseEnter: () => void;
  className?: string;
}

const HamburgerBtn: React.FC<HamburgerButtonProps> = ({
  onMouseEnter,
  className,
  isOpen,
}) => {
  return (
    <button
      onMouseEnter={onMouseEnter}
      className={`focus:outline-none ${className}`}
    >
      {isOpen ? (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="4"
            d="M6 18L18 6M6 6l12 12"
          ></path>
        </svg>
      ) : (
        <section className="">
          <div className="mb-1 h-[2px] w-6 bg-slate-100"></div>
          <div className="mb-1 h-[2px] w-6 bg-slate-100"></div>
          <div className="h-[2px] w-4 bg-slate-100"></div>
        </section>
      )}
    </button>
  );
};

export default HamburgerBtn;