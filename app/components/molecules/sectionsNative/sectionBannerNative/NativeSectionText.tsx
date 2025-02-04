import React from "react";
import Btn from "../../../atoms/buttons/Btn";
import SubtitleMain from "@/app/components/atoms/SubtitleMain";
import TitleMain from "@/app/components/atoms/TitleMain";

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
    <section className="relative w-full h-[60%] md:w-1/2 gap-3 md:justify-center md:gap-5 flex flex-col justify-end pb-10 md:h-full xl:justify-start xl:pt-20 xl:pl-20">
      <TitleMain title={title} className="text-start" />
      <hr className="w-full border-t-2 border-white" />
      <SubtitleMain subtitle={subtitle} />
      <p className="mt-4 text-[14px] font-semibold xl:pt-10">{text}</p>
      {href && (
        <section className="mt-auto md:mt-0 flex justify-center md:justify-start">
          <Btn
            href={href}
            className="px-4 py-3 border-2 text-center text-white text-xl font-bold rounded-full w-40"
          >
            <span>Voir plus</span>
          </Btn>
        </section>
      )}
    </section>
  );
};

export default NativeSectionText;
