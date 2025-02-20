import React from "react";
import BannerMain from "../components/molecules/banner/BannerMain";
import dataTextes from "../data/dataTextes";
import {
  ConnectiviteInstantanee,
  QuestionQrCode,
  Marketing,
  LiberezPotentielProjet,
  SliderQrCode,
  UtilisationDeQrCode,
  QrCodesOptimiserFiable,
  PersonnalisationComplete,
  SectionCardInfoQR,
  CreezQrCodeEtLogo,
  ImageVersQrCodes,
  QrCodesFormeUnique,
  BoostezVosScan,
  CorpsInterieurQr,
} from "../components/molecules/sectionQrCode";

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
      <CorpsInterieurQr />
    </>
  );
}

export default page;
