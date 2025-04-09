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
  return href ? (
    <Link href={href} className={`${className} transition duration-300 ease-in-out`}>
      {children}
    </Link>
  ) : (
    <button onClick={onClick} className={className}>
      {children}
    </button>
  );
};

export default Btn;