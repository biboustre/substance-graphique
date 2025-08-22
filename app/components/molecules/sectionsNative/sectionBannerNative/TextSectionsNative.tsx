import React from "react";
import SubtitleMain from "@/app/components/atoms/SubtitleMain";
import TextWithLineBreaks from "@/app/features/TextWithLineBreak";
import AnimatedLink from "../../AnimatedLink";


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
        className={`text-center font-montserrat md:text-start md:text-xl lg:text-[25px] 2xl:text-[30px] lg:tracking-wide font-bold `}
      />
      <TextWithLineBreaks
        className={`text-center font-montserrat px-1 md:px-0 md:text-start mt-4 text-[17px] sm:text-[16px] lg:text-[17px] 2xl:text-[22px]`}
        text={text}
      />
      {href && (
        <section className="mt-auto md:mt-0 flex justify-center md:justify-start">
          <AnimatedLink
            href={href}
            className={`px-4 py-3 border-2 rounded-full hover:scale-95 hover:bg-white duration-300 hover:text-black text-center font-montserrat text-white text-xl font-semibold w-40 mt-10 2xl:mt-20 `}
          >
            <span>Voir plus</span>
          </AnimatedLink>
        </section>
      )}
    </section>
  );
};

export default TextSectionsNative;
