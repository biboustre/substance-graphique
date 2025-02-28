"use client";

import React, { useEffect, useState } from "react";
import SectionBannerNative from "./components/molecules/sectionsNative/sectionBannerNative/SectionBannerNative";
import BannerMain from "./components/molecules/banner/BannerMain";
import { SectionBannerData } from "./data/dataSectionBannerNative";
import SectionCitation from "./components/molecules/sectionsNative/SectionCitation";
import ComportementSubstance from "./components/molecules/sectionsNative/ComportementSubstance";
import RetourExperiences from "./components/molecules/sectionsNative/RetourExperiences";
import ReferencesSection from "./components/molecules/sectionsNative/ReferencesSection";
import dataTextes from "./data/datas";
import PotentielProjet from "./components/molecules/sectionsNative/PotentielProjet";
import ScrollingText from "./features/ScrollingText";

interface BannerSectionDataProps {
  id: number;
  bgSrc: string;
  imgSrc: string;
  title: string;
  subtitle: string;
  text: string;
  href: string;
}

const Home: React.FC = () => {
  const [banners, setBanners] = useState<BannerSectionDataProps[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const data: BannerSectionDataProps[] = SectionBannerData;
      setBanners(data);
    };

    fetchData();
  }, []);

  return (
    <>
      <BannerMain
        title={dataTextes.home.banner.title}
        text={dataTextes.home.banner.text}
        videoSrc={dataTextes.home.banner.videoSrc}
      />
      {banners.map((banner) => (
        <SectionBannerNative
          key={banner.id}
          bgSrc={banner.bgSrc}
          imgSrc={banner.imgSrc}
          title={banner.title}
          subtitle={banner.subtitle}
          text={banner.text}
          href={banner.href}
        />
      ))}
      <ScrollingText text="Votre texte défilant ici -" className="bg-black" />
      <ScrollingText text="- Votre texte défilant ici" className="bg-black" direction="right"/>
      <SectionCitation
        text={dataTextes.home.citation.text}
        classNameMain="bg-black"
        className="lg:text-5xl md:w-[50vw] sm:text-3xl lg:w-[60vw] max-w-[900px] 2xl:py-10"
      />
      <ComportementSubstance />
      <RetourExperiences className="bg-black" />
      <ReferencesSection />
      <PotentielProjet />
    </>
  );
};

export default Home;
