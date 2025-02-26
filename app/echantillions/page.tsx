import React from "react";
import data from "@/app/data/datas";
import BannerMain from "@/app/components/molecules/banner/BannerMain";
import AperçuPortfolio from "../components/molecules/sectionEchantillions/AperçuPortfolio";

function Echantillion() {
  return (
    <>
      <BannerMain
        title={data.echantillions.banner.title}
        bgSrc={data.echantillions.banner.bgSrc}
        classNameBgSrc="object-center"
      />
      <AperçuPortfolio />
    </>
  );
}

export default Echantillion;
