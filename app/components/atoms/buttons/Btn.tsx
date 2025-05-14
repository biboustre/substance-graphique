import React from "react";
import Link from "next/link";

interface ButtonProps {
  children?: React.ReactNode;
  href?: string;
  // onClick?: () => void;
  onClick?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  className?: string;
}

const Btn: React.FC<ButtonProps> = ({
  href,
  onClick,
  children,
  className,
}) => {
  const classBtnLink = " transition duration-300 ease-in-out border-2 hover:bg-white hover:text-black hover:scale-110 rounded-full";
  return href ? (
    <Link href={href} className={`${className} ${classBtnLink} `}>
      {children}
    </Link>
  ) : (
    <button onClick={onClick} className={`${className} ${classBtnLink}`}>
      {children}
    </button>
  );
};

export default Btn;