"use client";

import React from "react";
import BannerMain from "../components/molecules/banner/BannerMain";
import SectionCitation from "../components/molecules/sectionsNative/SectionCitation";
import data from "../data/datas";
import ExperiencesImpression from "../components/molecules/sectionImpression/ExperiencesImpression";
import TheSolution from "../components/molecules/sectionImpression/LaSolution";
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
        bgSrcMobile={data.impression.banner.bgSrcMobile}
        imgSrc={data.impression.banner.imgSrc}
        textDefilant="impression"
      />
      <SectionCitation
        style={{ backgroundImage: 'url("/images/wave ok.webp")' }}
        title={data.impression.citation.title}
        text={data.impression.citation.textMain}
        // src={data.impression.citation.src}
        classNameText="md:text-2xl px-1 md:px-0 max-w-[900px] 2xl:max-w-[1100px] font-normal"
        classNameSection="xl:py-40 lg:gap-14"
        classNameTitle="max-w-[900px] text-[31px] md:text-[32px] font-montserrat font-bold 2xl:text-[40px] 2xl:max-w-[1150px]"
        classNameHr="lg:w-[32vw]"
      >
        <ExperiencesImpression />
      </SectionCitation>
      <InfosImpression />
      <TheSolution />
      <AperçuProposition />
      <DownloadPDF />
      <PartenaireIdeal />
      <ReferencesSection />
      <RetourExperiences texts={data.impression.retourExperiencesImprimeri.textes.map((item) => item.text)} />
      <ServiceGraphique />
      <section className="h-screen bg-slate-600">

      </section>
    </>
  );
}

export default Impression;



// qdqsd
