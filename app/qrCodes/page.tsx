import React from "react";
import BannerMain from "../components/molecules/banner/BannerMain";
import dataTextes from "../data/dataTextes";
import ConnectiviteInstantanee from "../components/molecules/sectionQrCode/ConnectiviteInstantanee";
import QuestionQrCode from "../components/molecules/sectionQrCode/QuestionQrCode";
// import SectionCitation from "../components/molecules/sectionsNative/sectionCitation/SectionCitation";
import Marketing from "../components/molecules/sectionQrCode/Marketing";
import LiberezPotentielProjet from "../components/molecules/sectionQrCode/LiberezPotentielProjet";
import SliderQrCode from "../components/molecules/sectionQrCode/sliderQrCode/SliderQrCode";
import UtilisationDeQrCode from "../components/molecules/sectionQrCode/UtilisationDeQrCode";
import QrCodesOptimiserFiable from "../components/molecules/sectionQrCode/QrCodesOptimiserFiable";
import PersonnalisationComplete from "../components/molecules/sectionQrCode/PersonnalisationComplete";
import SectionCardInfoQR from "../components/molecules/sectionQrCode/sectionCardsInfosQR/SectionCardInfoQR";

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
      <QuestionQrCode />
      <Marketing />
      <LiberezPotentielProjet />
      <SliderQrCode />
      <UtilisationDeQrCode />
      <QrCodesOptimiserFiable />
      <PersonnalisationComplete />
      <SectionCardInfoQR />
    </>
  );
}

export default page;
