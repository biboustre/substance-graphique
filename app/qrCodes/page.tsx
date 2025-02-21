import React from "react";
import BannerMain from "../components/molecules/banner/BannerMain";
import datas from "../data/dataTextes";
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
  SolutionQrCodes,
} from "../components/molecules/sectionQrCode";
import ScrollingText from "../features/ScrollingText";
import Tableau from "../components/molecules/sectionQrCode/Tableau";
import SecuriteScanQr from "../components/molecules/sectionQrCode/sectionSecuriter/SecuriteScanQr";

function page() {
  return (
    <>
      <BannerMain
        title={datas.qrCode.banner.title}
        bgSrc={datas.qrCode.banner.bgSrc}
        classNameDescription="md:items-start md:pl-20"
        classNameTitle="md:text-9xl"
      />
      {/* <ConnectiviteInstantanee />
      <QuestionQrCode />
      <Marketing />
      <ScrollingText text="text ici deroulant" className="bg-black" />
      <LiberezPotentielProjet />
      <SliderQrCode />
      <UtilisationDeQrCode />
      <QrCodesOptimiserFiable />
      <SectionCardInfoQR />
      <PersonnalisationComplete />
      <CreezQrCodeEtLogo />
      <ImageVersQrCodes />
      <QrCodesFormeUnique />
      <CorpsInterieurQr />
      <BoostezVosScan /> */}
      <SecuriteScanQr />
      <SolutionQrCodes />
      <Tableau />
      <LiberezPotentielProjet />
    </>
  );
}

export default page;
