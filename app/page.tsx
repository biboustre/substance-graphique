"use client";

import React, { useEffect, useState } from "react";
import SectionBannerNative from "./components/molecules/sectionsNative/sectionBannerNative/SectionBannerNative";
import BannerMain from "./components/molecules/banner/BannerMain";
import { SectionBannerData } from "./data/dataSectionBannerNative";
import SectionCitation from "./components/molecules/sectionsNative/sectionCitation/SectionCitation";
import ComportementSubstance from "./components/molecules/sectionsNative/comportementSubtance/ComportementSubstance";
import RetourExperiences from "./components/molecules/sectionsNative/retourExperiences/RetourExperiences";
import ReferencesSection from "./components/molecules/sectionsNative/references/ReferencesSection";
import dataTextes from "./data/dataTextes";
import PotentielProjet from "./components/molecules/sectionsNative/potentielProjet/PotentielProjet";
import LaboratoireCreatif from "./components/molecules/sectionsNative/laboratoireCréatif/LaboratoireCreatif";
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
      <ScrollingText text="Votre texte défilant ici" className="bg-black" />
      <SectionCitation text={dataTextes.home.citation.text} classNameMain="bg-black"/>
      <ComportementSubstance />
      <RetourExperiences className="bg-black" />
      <ReferencesSection />
      <PotentielProjet />
    </>
  );
};

export default Home;
