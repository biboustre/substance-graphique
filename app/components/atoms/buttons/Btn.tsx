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
  const classBtnLink = "uppercase transition duration-300 ease-in-out";
  return href ? (
    <Link href={href} className={`${className} ${classBtnLink}`}>
      {children}
    </Link>
  ) : (
    <button onClick={onClick} className={`${className} ${classBtnLink}`}>
      {children}
    </button>
  );
};

export default Btn;