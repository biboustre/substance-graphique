"use client";

import React, { useEffect, useRef, useState } from "react";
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

  const scrollButtonRef = useRef<HTMLButtonElement>(null);
  const [isButtonHidden, setIsButtonHidden] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsButtonHidden(true);
      } else {
        setIsButtonHidden(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleScrollButtonClick = () => {
    if (scrollButtonRef.current) {
      window.scrollTo({
        top:
          scrollButtonRef.current.offsetTop +
          scrollButtonRef.current.clientHeight,
        behavior: "smooth",
      });
      setIsButtonHidden(true);
    }
  };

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
      <SectionCitation
        text={dataTextes.home.citation.text}
        classNameMain="bg-black"
        className="lg:text-5xl md:w-[50vw] sm:text-3xl lg:w-[60vw]"
      />
      <ComportementSubstance />
      <RetourExperiences className="bg-black" />
      <ReferencesSection />
      <PotentielProjet />
      <button
        ref={scrollButtonRef}
        className={`absolute left-0 bottom-5 w-40 h-40 bg-white rounded-full cursor-pointer transition-transform duration-1000 ease-in-out opacity-100 ${
          isButtonHidden ? "transform -translate-x-full opacity-0" : ""
        }`}
        onClick={handleScrollButtonClick}
      ></button>
    </>
  );
};

export default Home;
