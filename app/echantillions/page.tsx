import React from "react";
import data from "@/app/data/datas";
import BannerMain from "@/app/components/molecules/banner/BannerMain";
import PortfolioEchantillions from "../components/molecules/sectionEchantillions/PortfolioEchantillions";

function Echantillion() {
  return (
    <>
      <BannerMain
        title={data.echantillions.banner.title}
        bgSrc={data.echantillions.banner.bgSrc}
        bgSrcMobile={data.echantillions.banner.bgSrcMobile}
        classNameBgSrc="object-center"
        textDefilant="échantillons"
      />
      <PortfolioEchantillions />
    </>
  );
}

export default Echantillion;
