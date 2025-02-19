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
import CreezQrCodeEtLogo from "../components/molecules/sectionQrCode/CreezQrCodeEtLogo";
import ImageVersQrCodes from "../components/molecules/sectionQrCode/ImageVersQrCodes";
import QrCodesFormeUnique from "../components/molecules/sectionQrCode/QrCodesFormeUnique";
import BoostezVosScan from "../components/molecules/sectionQrCode/BoostezVosScan";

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
      <SectionCardInfoQR />
      <PersonnalisationComplete />
      <CreezQrCodeEtLogo  />
      <ImageVersQrCodes />
      <QrCodesFormeUnique />
      <BoostezVosScan />
    </>
  );
}

export default page;
