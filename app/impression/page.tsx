"use client";

import React from "react";
import BannerMain from "../components/molecules/banner/BannerMain";
import SectionCitation from "../components/molecules/sectionsNative/SectionCitation";
import data from "../data/datas";
import ExperiencesImpression from "../components/molecules/sectionImpression/ExperiencesImpression";
import TheSolution from "../components/molecules/sectionImpression/LaSolution";
import ScrollingText from "../features/ScrollingText";
import ReferencesSection from "../components/molecules/sectionsNative/ReferencesSection";
import DownloadPDF from "../components/molecules/sectionImpression/Download";
import PartenaireIdeal from "../components/molecules/sectionImpression/PartenaireIdeal";
import RetourExperiences from "../components/molecules/sectionsNative/RetourExperiences";
import ServiceGraphique from "../components/molecules/sectionImpression/ServiceGraphique";
import AperçuProposition from "../components/molecules/sectionImpression/aperçuProposition/AperçuProposition";
import InfosImpression from "../components/molecules/sectionImpression/InfosImpression";

function Impression() {
  return (
    <>
      <BannerMain
        title={data.impression.banner.title}
        bgSrc={data.impression.banner.bgSrc}
        imgSrc={data.impression.banner.imgSrc}
      />
      <SectionCitation
        style={{ backgroundImage: 'url("/images/wave ok.webp")' }}
        title={data.impression.citation.title}
        text={data.impression.citation.textMain}
        // src={data.impression.citation.src}
        classNameText="lg:text-xl max-w-[800px]"
        classNameMain="xl:py-20"
        classNameTitle="max-w-[1000px] md:text-[41px]"
      >
        <ExperiencesImpression />
      </SectionCitation>
      <InfosImpression />
      <TheSolution />
      <ScrollingText
        text="- laboratoire créatif substance graphique"
        className="bg-pink-800 bg-gradient-to-r from-black/90 to-transparent "
      />
      <AperçuProposition />
      <DownloadPDF />
      <PartenaireIdeal />
      <ReferencesSection />
      <RetourExperiences className="bg-pink-800 bg-gradient-to-r from-black/90 to-transparent" />
      <ServiceGraphique />
    </>
  );
}

export default Impression;
