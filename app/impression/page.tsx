"use client";

import React from "react";
import BannerMain from "../components/molecules/banner/BannerMain";
import SectionCitation from "../components/molecules/sectionsNative/sectionCitation/SectionCitation";
import dataTextes from "../data/dataTextes";
import ExperiencesImpression from "../components/molecules/sectionImpression/ExperiencesImpression";
import TheSolution from "../components/molecules/sectionImpression/LaSolution";
import ScrollingText from "../features/ScrollingText";
import ReferencesSection from "../components/molecules/sectionsNative/references/ReferencesSection";
import DownloadPDF from "../components/molecules/sectionImpression/UploadPDF";
import PartenaireIdeal from "../components/molecules/sectionImpression/PartenaireIdeal";
import RetourExperiences from "../components/molecules/sectionsNative/retourExperiences/RetourExperiences";
import ServiceGraphique from "../components/molecules/sectionImpression/ServiceGraphique";
import AperçuProposition from "../components/molecules/sectionImpression/AperçuProposition";
import InfosImpression from "../components/molecules/sectionImpression/InfosImpression";

function page() {
  return (
    <>
      <BannerMain
        title={dataTextes.impression.banner.title}
        bgSrc={dataTextes.impression.banner.bgSrc}
        imgSrc={dataTextes.impression.banner.imgSrc}
      />
      <SectionCitation
        title={dataTextes.impression.citation.title}
        text={dataTextes.impression.citation.textMain}
        src={dataTextes.impression.citation.src}
        className="lg:text-3xl max-w-[1300px]"
        classNameMain="bg-black xl:py-20"
      >
        <ExperiencesImpression />
      </SectionCitation>
      <InfosImpression />
      <TheSolution />
      <ScrollingText
        text="Votre texte défilant ici"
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

export default page;
