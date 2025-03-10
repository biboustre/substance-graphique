import React from "react";
import BannerMain from "../components/molecules/banner/BannerMain";
import datas from "../data/datas";
import NosEchanges from "../components/molecules/sectionProcessus/NosEchanges";
import ScrollingText from "../features/ScrollingText";
import SectionCitation from "../components/molecules/sectionsNative/SectionCitation";
import EchantillonsPortfolio from "../components/molecules/sectionProcessus/EchantillonsPortfolio";
import { LiberezPotentielProjet } from "../components/molecules/sectionQrCode";

function processus() {
  return (
    <>
      <BannerMain
        title={datas.processus.banner.title}
        bgSrc={datas.processus.banner.bgSrc}
        classNameDescription="md:items-start md:pl-20"
        classNameTitle="md:text-9xl"
      />
      <NosEchanges />
      <ScrollingText text="Votre texte défilant ici" className="bg-black" />
      <SectionCitation
        text={datas.processus.citation.text}
        // src={datas.processus.citation.src}
        className="md:text-4xl lg:w-[75%] lg:text-5xl py-20 max-w-[900px]"
        style={{ backgroundImage: `url(${datas.processus.citation.src})` }}
      />
      <LiberezPotentielProjet bgSrc={datas.processus.liberezPotentiel.bgSrc} />
      <EchantillonsPortfolio />
    </>
  );
}

export default processus;
