import React from "react";
import BannerMain from "../components/molecules/banner/BannerMain";
import dataTextes from "../data/dataTextes";
import ConnectiviteInstantanee from "../components/molecules/sectionQrCode/ConnectiviteInstantanee";
// import QuestionQrCode from "../components/molecules/sectionQrCode/QuestionQrCode";
// import SectionCitation from "../components/molecules/sectionsNative/sectionCitation/SectionCitation";
import Marketing from "../components/molecules/sectionQrCode/Marketing";
import LiberezPotentielProjet from "../components/molecules/sectionQrCode/LiberezPotentielProjet";
import SliderQrCode from "../components/molecules/sectionQrCode/sliderQrCode/SliderQrCode";

function page() {
  return (
    <>
      <BannerMain
        title={dataTextes.qrCode.banner.title}
        bgSrc={dataTextes.qrCode.banner.bgSrc}
        classNameDescription="md:items-start md:pl-20"
        classNameTitle="md:text-9xl"
      />
      <ConnectiviteInstantanee />
      {/* <QuestionQrCode /> */}
      <Marketing />
      <LiberezPotentielProjet />
      <SliderQrCode />
    </>
  );
}

export default page;
