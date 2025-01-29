import React from "react";
import BannerHome from "../components/molecules/banner/BannerHome";
import SectionCitation from "../components/molecules/sectionsNative/sectionCitation/SectionCitation";
import dataTextes from "../data/dataTextes";
import ExperiencesImpression from "../components/molecules/ExperiencesImpression";

function page() {
  return (
    <>
      <BannerHome
        title="l'impression réinventée"
        bgSrc="/images/native/impression-background.webp"
        imgSrc="/images/native/eclaboussure-impression.webp"
      />
      <SectionCitation
        title="Citation"
        text={dataTextes.home.citation.text}
        src="/images/native/impression-background.webp"
      >
        <ExperiencesImpression />
      </SectionCitation>
    </>
  );
}

export default page;
