"use client";

import React, { useEffect, useState } from "react";
import SectionBannerNative from "./components/molecules/sectionsNative/sectionBannerNative/SectionBannerNative";
import BannerHomeTopMain from "./components/molecules/banner/BannerHomeTopMain";
import { SectionBannerData } from "./data/dataSectionBannerNative";
import SectionCitation from "./components/molecules/sectionsNative/sectionCitation/SectionCitation";
import ComportementSubstance from "./components/molecules/sectionsNative/comportementSubtance/ComportementSubstance";

interface BannerDataProps {
  id: number;
  bgSrc: string;
  imgSrc: string;
  title: string;
  subtitle: string;
  text: string;
  href: string;
}

const Home: React.FC = () => {
  const [banners, setBanners] = useState<BannerDataProps[]>([]);

  useEffect(() => {
    // Simuler un appel API en récupérant les données du fichier local
    const fetchData = async () => {
      const data: BannerDataProps[] = SectionBannerData;
      setBanners(data);
    };

    fetchData();
  }, []);

  return (
    <>
      <BannerHomeTopMain
        title="le laboratoire qui détient votre identité visuelle"
        text="l'alchimie de l'image"
        videoSrc="/videos/bannerHome.mp4"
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
      <SectionCitation />
      <ComportementSubstance />
    </>
  );
};

export default Home;
