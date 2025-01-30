import React from "react";

interface TitleMainProps {
  title: string;
  className?: string;
}

function TitleMain({ title, className }: TitleMainProps) {
  return <h1 className={`text-5xl text-center md:text-7xl uppercase font-bigNoodle ${className}`}>{title}</h1>;
}

export default TitleMain;
