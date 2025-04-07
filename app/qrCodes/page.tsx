"use client";

import BannerMain from "../components/molecules/banner/BannerMain";
import datas from "../data/datas";
import {
  ConnectiviteInstantanee,
  QuestionQrCode,
  Marketing,
  LiberezPotentielProjet,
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

function QrCode() {
  return (
    <>
      <BannerMain
        title={datas.qrCode.banner.title}
        bgSrc={datas.qrCode.banner.bgSrc}
        classNameDescription="md:items-start md:pl-20"
      />
      <ConnectiviteInstantanee />
      <QuestionQrCode />
      <Marketing />
      <LiberezPotentielProjet bgSrc={datas.qrCode.liberezPotentielProjet.bgSrc}>
        <ScrollingText text="laboratoire créatif substance graphique" />
      </LiberezPotentielProjet>
      <UtilisationDeQrCode />
      <QrCodesOptimiserFiable />
      <SectionCardInfoQR />
      <PersonnalisationComplete />
      <CreezQrCodeEtLogo />
      <ImageVersQrCodes />
      <QrCodesFormeUnique />
      <CorpsInterieurQr />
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
