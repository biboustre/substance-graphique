"use client";

import React from "react";
import BannerMain from "../components/molecules/banner/BannerMain";
import datas from "../data/datas";
import ComingSoon from "../components/molecules/sectionFormation/ComingSoon";
import PotentielProjet from "../components/molecules/sectionsNative/PotentielProjetNative";

function Formation() {
  return (
    <>
      <BannerMain
        bgSrc={datas.formation.banner.bgSrc}
        bgSrcMobile={datas.formation.banner.bgSrcMobile}
        title={datas.formation.banner.title}
        classNameDescription="md:items-start md:pl-20"
        classNameTitle="md:text-9xl"
        textDefilant="Formation"
      />
      <ComingSoon />
      <PotentielProjet
        text="contactez nous pour en savoir plus sur la formation"
        href="contact"
        textLien="Contact"
        classTitle="max-w-[550px] xl:max-w-[800px]"
      />
    </>
  );
}

export default Formation;
