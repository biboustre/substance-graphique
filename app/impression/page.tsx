import React from "react";
import BannerMain from "../components/molecules/banner/BannerMain";
import SectionCitation from "../components/molecules/sectionsNative/sectionCitation/SectionCitation";
import dataTextes from "../data/dataTextes";
import ExperiencesImpression from "../components/molecules/sectionImpression/ExperiencesImpression";
import TheSolution from "../components/molecules/sectionImpression/LaSolution";

function page() {
  return (
    <>
      <BannerMain
        title={dataTextes.impression.banner.title}
        bgSrc={dataTextes.impression.banner.bgSrc}
        imgSrc={dataTextes.impression.banner.imgSrc}
      />
      <SectionCitation
        title={dataTextes.impression.citation.title}
        text={dataTextes.impression.citation.textMain}
        src={dataTextes.impression.citation.src}
        className="lg:text-4xl"
      >
        <ExperiencesImpression />
      </SectionCitation>
      <TheSolution />
    </>
  );
}

export default page;
