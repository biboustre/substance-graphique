"use client";

import BannerMain from "../components/molecules/banner/BannerMain";
import datas from "../data/datas";
import {
  ConnectiviteInstantanee,
  QuestionQrCode,
  Marketing,
  LiberezPotentielProjet,
  SliderQrCode,
  QrCodesOptimiserFiable,
  PersonnalisationComplete,
  SectionCardInfoQR,
  CreezQrCodeEtLogo,
  ImageVersQrCodes,
  QrCodesFormeUnique,
  BoostezVosScan,
  PersonnalisezCorpsInterieurQr,
  SolutionQrCodes,
} from "../components/molecules/sectionQrCode";
import Tableau from "../components/molecules/sectionQrCode/Tableau";
import SecuriteScanQr from "../components/molecules/sectionQrCode/sectionSecuriter/SecuriteScanQr";

function QrCode() {
  return (
    <>
      <BannerMain
        title={datas.qrCode.banner.title}
        bgSrc={datas.qrCode.banner.bgSrc}
        bgSrcMobile={datas.qrCode.banner.bgSrcMobile}
        classNameDescription="md:items-start md:pl-20"
        textDefilant="QR CODE"
      />
      <ConnectiviteInstantanee />
      <QuestionQrCode />
      <Marketing />
      <LiberezPotentielProjet
        bgSrc={datas.qrCode.liberezPotentielProjet.bgSrc}
      />
      <SliderQrCode />
      <QrCodesOptimiserFiable />
      <SectionCardInfoQR />
      <PersonnalisationComplete />
      <CreezQrCodeEtLogo />
      <ImageVersQrCodes />
      <QrCodesFormeUnique />
      <PersonnalisezCorpsInterieurQr />
      <BoostezVosScan />
      <SecuriteScanQr />
      <SolutionQrCodes />
      <Tableau />
      <LiberezPotentielProjet
        bgSrc={datas.qrCode.liberezPotentielProjet.bgSrc}
      />
    </>
  );
}

export default QrCode;
