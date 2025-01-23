import React from "react";
import Btn from "../../atoms/buttons/Btn";

interface NativeSectionTextProps {
  title: string;
  subtitle: string;
  text: string;
  href?: string;
}

const NativeSectionText: React.FC<NativeSectionTextProps> = ({
  title,
  subtitle,
  text,
  href,
}) => {
  return (
    <section className="w-full h-1/2 md:w-1/2 p-4 gap-3 md:justify-center md:gap-5 flex flex-col md:h-full xl:justify-start xl:pt-20 xl:pl-20">
      <h1 className="text-7xl uppercase font-bigNoodle md:text-8xl xl:text-9xl">
        {title}
      </h1>
      <hr className="w-full border-t-2 border-white" />
      <h2 className="text-3xl md:text-4xl">{subtitle}</h2>
      <p className="mt-4 text-[20px] xl:text-[25px] xl:pt-10">{text}</p>
      {href && (
        <div className="flex justify-center md:justify-start mt-6">
          <Btn
            href={href}
            className="px-4 py-3 border-2 text-center text-white text-xl font-bold rounded-full w-40"
          >
            <span>Voir plus</span>
          </Btn>
        </div>
      )}
    </section>
  );
};

export default NativeSectionText;
