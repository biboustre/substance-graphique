"use client";

// Externes
import React from "react";
import datas from "./data/datas";
// Composants internes
import SectionBannerNative from "./components/molecules/sectionsNative/sectionBannerNative/SectionBannerNative";
import BannerMain from "./components/molecules/banner/BannerMain";
import SectionCitation from "./components/molecules/sectionsNative/SectionCitation";
import ComportementSubstance from "./components/molecules/sectionsNative/ComportementSubstance";
import RetourExperiences from "./components/molecules/sectionsNative/RetourExperiences";
import ReferencesSection from "./components/molecules/sectionsNative/ReferencesSection";
import PotentielProjet from "./components/molecules/sectionsNative/PotentielProjetNative";
import ScrollingText from "./features/ScrollingText";

const getClassNames = (index: number) => {
  return {
    classNameImg: index === 1 ? "w-[60%]" : "",
    classNameContainerFigure:
      index === 3
        ? "h-full items-end"
        : index === 4
        ? "absolute z-0 -right-36 -bottom-36 sm:-right-60 sm:-bottom-60 md:-right-32 md:-bottom-32 lg:-right-44 lg:-bottom-44 opacity-40 md:opacity-100"
        : "",
    classNameFigure: index === 4 ? "lg:pr-0" : "",
    classNameContainertxtImg: index === 4 ? "items-start" : "",
    classNameContainerText: index === 4 ? "xl:pl-40" : "",
  };
};

const Home: React.FC = () => {
  return (
    <>
      <BannerMain
        title={datas.home.banner.title}
        text={datas.home.banner.text}
        videoSrc={datas.home.banner.videoSrc}
      />
      {datas.home.bannerSectionNative.map((banner, index) => {
        const classNames = getClassNames(index); // Récupère les classes conditionnelles pour cet index
        return (
          <SectionBannerNative
            key={banner.id}
            bgSrcDesktop={banner.bgSrcDesktop}
            bgSrcMobile={banner.bgSrcMobile}
            imgSrc={banner.imgSrc}
            title={banner.title}
            subtitle={banner.subtitle}
            text={banner.text}
            href={banner.href}
            {...classNames} 
          />
        );
      })}
      <ScrollingText
        text="- le laboratoire substance graphique"
        className="bg-black"
        speed={450}
      />
      <ScrollingText
        text="- le laboratoire substance graphique"
        className="bg-black"
        direction="right"
        speed={450}
      />
      <SectionCitation
        text={datas.home.citation.text}
        classNameMain="bg-black"
        classNameText="text-2xl md:text-3xl md:w-[55vw] sm:text-2xl md:text-3xl lg:w-[40vw] max-w-[900px] 2xl:text-5xl 2xl:py-10"
      />
      <ComportementSubstance />
      <RetourExperiences className="bg-black" />
      <ReferencesSection />
      <PotentielProjet
        text="libérez le potentiel de votre projet"
        href="contact"
        textLien="CONTACT"
      />
    </>
  );
};

export default Home;
