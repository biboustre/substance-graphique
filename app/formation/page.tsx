import React from "react";
import BannerMain from "../components/molecules/banner/BannerMain";
import datas from "../data/datas";
import ComingSoon from "../components/molecules/sectionFormation/ComingSoon";

function Formation() {
  return (
    <>
      <BannerMain
        bgSrc={datas.formation.banner.bgSrc}
        title={datas.formation.banner.title}
        classNameDescription="md:items-start md:pl-20"
        classNameTitle="md:text-9xl"
      />
      <ComingSoon />
    </>
  );
}

export default Formation;
