"use client";

import SectionBannerNative from "./components/molecules/sectionsNative/sectionBannerNative/SectionBannerNative";
import BannerMain from "./components/molecules/banner/BannerMain";
import SectionCitation from "./components/molecules/sectionsNative/SectionCitation";
import ComportementSubstance from "./components/molecules/sectionsNative/ComportementSubstance";
import RetourExperiences from "./components/molecules/sectionsNative/RetourExperiences";
import ReferencesSection from "./components/molecules/sectionsNative/ReferencesSection";
import datas from "./data/datas";
import PotentielProjet from "./components/molecules/sectionsNative/PotentielProjetNative";
import ScrollingText from "./features/ScrollingText";

const Home: React.FC = () => {
  return (
    <>
      <BannerMain
        title={datas.home.banner.title}
        text={datas.home.banner.text}
        videoSrc={datas.home.banner.videoSrc}
      />
      {datas.home.bannerSectionNative.map((banner, index) => (
        <SectionBannerNative
          key={banner.id}
          bgSrcDesktop={banner.bgSrcDesktop}
          bgSrcMobile={banner.bgSrcMobile}
          imgSrc={banner.imgSrc}
          title={banner.title}
          subtitle={banner.subtitle}
          text={banner.text}
          href={banner.href}
          classNameImg={index === 1 ? "w-[60%]" : index === 3 ? "" : ""} //Classe personnaliser passer en props pour chaque img de ImageSection
          className={index === 3 ? "h-full items-end" : ""}
        />
      ))}
      <ScrollingText
        text="- le laboratoire substance graphique"
        className="bg-black"
      />
      <ScrollingText
        text="- le laboratoire substance graphique"
        className="bg-black"
        direction="right"
      />
      <SectionCitation
        text={datas.home.citation.text}
        classNameMain="bg-black"
        classNameText=" md:w-[55vw] sm:text-3xl lg:w-[40vw] max-w-[900px] 2xl:text-5xl 2xl:py-10"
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
