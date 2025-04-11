import React from "react";
import ScrollingText from "../features/ScrollingText";
import datas from "../data/datas";
import BannerMain from "../components/molecules/banner/BannerMain";

interface SectionMentionProps {
  title: string;
  cat: string;
  text?: string;
  name?: string;
  email?: string;
  siret?: string;
}

function MentionLégale() {
  const SectionMention: React.FC<SectionMentionProps> = ({
    title,
    cat,
    text,
    name,
    email,
    siret,
  }) => {
    return (
      <section className="flex flex-col gap-10">
        <h2 className="text-xl">{cat}</h2>
        <h1 className="text-xl md:text-3xl font-bold">{title}</h1>
        {text && <p className="sm:text-base md:text-lg">{text}</p>}
        <section>
          {siret && name && email && (
            <p className="md:text-xl">
              {name} <br />
              {email} <br />
              {siret}
            </p>
          )}
        </section>
      </section>
    );
  };

  return (
    <>
      <BannerMain
        title="Mentions légales"
        bgSrc={datas.mentionsLegales.bgSrc}
        bgSrcMobile={datas.mentionsLegales.bgSrcMobile}
        alt={datas.mentionsLegales.alt}
        textDefilant="mentions légales"
      />
      <section className="bg-black/95 text-white px-4 ">
        <section className="py-28 flex flex-col gap-14 md:px-[10%]">
          {datas.mentionsLegales.categories.map((cat, index) => (
            <SectionMention
              key={index}
              title={cat.title}
              cat={cat.cat}
              text={cat.text}
              name={cat.name}
              email={cat.email}
              siret={cat.siret}
            />
          ))}
        </section>

        <ScrollingText text="mentions légales - " />
      </section>
    </>
  );
}

export default MentionLégale;
