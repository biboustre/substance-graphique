import React from "react";
import Btn from "../../../atoms/buttons/Btn";
import SubtitleMain from "@/app/components/atoms/SubtitleMain";
import TextWithLineBreaks from "@/app/features/TextWithLineBreak";

interface NativeSectionTextProps {
  title: string;
  subtitle: string;
  text: string;
  href?: string;
  classNameContainerText?: string;
}

const TextSectionsNative: React.FC<NativeSectionTextProps> = ({
  title,
  subtitle,
  text,
  href,
  classNameContainerText = "",
}) => {
  return (
    <section className={`${classNameContainerText} w-full  md:w-1/2 gap-3 md:justify-center md:gap-5 flex flex-col justify-end pb-10 px-2 md:px-0  xl:justify-start  xl:pl-20`}>
      <h1 className="uppercase font-bigNoodle text-5xl text-center md:text-start md:text-6xl 2xl:text-[90px]">
        {title}
      </h1>
      <hr className="w-full border-t-2 border-white" />
      <SubtitleMain
        subtitle={subtitle}
        className="text-center md:text-start md:text-xl lg:text-[25px] 2xl:text-[30px] tracking-wide font-semibold"
      />
      <TextWithLineBreaks
        className="text-center px-1 md:px-0 md:text-start mt-4 text-[15px] sm:text-[16px] lg:text-[17px] 2xl:text-[22px]"
        text={text}
      />
      {href && (
        <section className="mt-auto md:mt-0 flex justify-center md:justify-start">
          <Btn
            href={href}
            className="px-4 py-3 border-2 text-center text-white text-xl font-bold rounded-full w-40 mt-10 2xl:mt-20 hover:bg-white hover:text-black "
          >
            <span>Voir plus</span>
          </Btn>
        </section>
      )}
    </section>
  );
};

export default TextSectionsNative;
