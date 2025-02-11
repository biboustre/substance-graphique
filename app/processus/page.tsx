import React from "react";
import BannerMain from "../components/molecules/banner/BannerMain";
import dataTextes from "../data/dataTextes";
import NosEchanges from "../components/molecules/sectionProcessus/NosEchanges";
import ScrollingText from "../features/ScrollingText";
import SectionCitation from "../components/molecules/sectionsNative/sectionCitation/SectionCitation";
import PotentielProjet from "../components/molecules/sectionProcessus/LiberezPotentiel";
import EchantillonsPortfolio from "../components/molecules/sectionProcessus/EchantillonsPortfolio";

function page() {
  return (
    <>
      <BannerMain
        title={dataTextes.processus.banner.title}
        bgSrc={dataTextes.processus.banner.bgSrc}
        classNameDescription="md:items-start md:pl-20"
        classNameTitle="md:text-9xl"
      />
      <NosEchanges />
      <ScrollingText text="Votre texte défilant ici" className="bg-black" />
      <SectionCitation
        text={dataTextes.processus.citation.text}
        src={dataTextes.processus.citation.src}
        className="md:text-4xl lg:w-[75%] lg:text-5xl py-20"
      />
      <PotentielProjet />
      <EchantillonsPortfolio />
    </>
  );
}

export default page;
