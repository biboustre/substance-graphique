"use client";

// Externes
import React from "react";
import datas from "./data/datas";
// Composants internes
// import SectionBannerNative from "./components/molecules/sectionsNative/sectionBannerNative/SectionBannerNative";
import BannerMain from "./components/molecules/banner/BannerMain";
import SectionCitation from "./components/molecules/sectionsNative/SectionCitation";
import ComportementSubstance from "./components/molecules/sectionsNative/ComportementSubstance";
import RetourExperiences from "./components/molecules/sectionsNative/RetourExperiences";
import ReferencesSection from "./components/molecules/sectionsNative/ReferencesSection";
import PotentielProjet from "./components/molecules/sectionsNative/PotentielProjetNative";
import ScrollingText from "./features/ScrollingText";
import data from "@/app/data/datas";
import BannerNative from "./components/molecules/sectionsNative/Baniere-nativ-2";
import Header from "./layout/header/Header";

const getClassNames = (index: number) => {
  return {
    classNameImg: index === 1 ? "w-[60%]" : index === 4 ? "rotate-45 " : "",
    classNameContainerFigure:
      index === 3
        ? "h-full items-end"
        : index === 4
        ? "h-full items-end -mb-36 sm:-mb-52 md:-mb-0 md:mt-56 2xl:-mb-72"
        : "",
    
    classNameContainertxtImg: index === 3 || index === 4 ? "md:h-full" : index === 0 || index === 1 || index === 5 ? "pb-10 md:pb-0" : "",
    classNameContainerText: index === 4 ? "" : "",
    // className: index === 4 ? "h-[90vh]" : "",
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
      {/* {datas.home.bannerSectionNative.map((banner, index) => {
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
      })} */}

      <Header />

      <section className=" grid grid-cols-1 2xl:w-[100vw] bg-slate-600">
        {data.home.bannerSectionNative.map((card, index) => {
          const classNames = getClassNames(index);
          return (
            <BannerNative
              key={index}
              bgSrcDesktop={card.bgSrcDesktop}
              bgSrcMobile={card.bgSrcMobile}
              alt={card.alt}
              title={card.title}
              text={card.text}
              imgSrc={card.imgSrc}
              href={card.href}
              subtitle={card.subtitle}
              {...classNames}
              // className="w-[100vw] md:w-[100vw] lg:w-[100vw] xl:w-[100vw]"
            />
          );
        })}
      </section>



      <ScrollingText
        text="- le laboratoire créatif substance graphique"
        className="bg-black"
        speed={450}
      />
      <ScrollingText
        text="- le laboratoire créatif substance graphique"
        className="bg-black"
        direction="right"
        speed={450}
      />
      <SectionCitation
        text={datas.home.citation.text}
        classNameMain="bg-black py-10 2xl:py-20"
        classNameText="text-2xl max-w-[500px] font-bold md:text-4xl  lg:text-5xl lg:max-w-[990px]  md:max-w-[750px] 2xl:py-10"
        classNameHr="lg:w-[60vw] border-pink-950"
      />
      <ComportementSubstance />
      <RetourExperiences
        texts={datas.home.retourExperiences.textes.map((item) => item.text)}
      />
      <ReferencesSection />
      <PotentielProjet
        text="libérez le potentiel de votre projet"
        href="contact"
        textLien="CONTACT"
        classTitle="max-w-[800px]"
      />
    </>
  );
};

export default Home;
