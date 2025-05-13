import React from "react";
import BannerMain from "../components/molecules/banner/BannerMain";
import dataTextes from "../data/datas";
import FormContact from "../components/organisms/FormContact";
import ScrollingText from "../features/ScrollingText";

function contact() {
  const { title, bgSrc, bgSrcMobile } = dataTextes.contact.banner;

  return (
    <>
      <BannerMain
        title={title}
        bgSrc={bgSrc || undefined}
        bgSrcMobile={bgSrcMobile || undefined}
        classNameDescription=""
        classNameTitle="md:text-9xl"
        textDefilant="contact"
      />
      <FormContact />
      <ScrollingText text=" - le laboratoire créatif substance graphique" className="bg-black"  />
    </>
  );
}

export default contact;
