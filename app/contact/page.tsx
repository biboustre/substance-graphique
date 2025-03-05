import React from "react";
import BannerMain from "../components/molecules/banner/BannerMain";
import dataTextes from "../data/datas";
import FormContact from "../components/organisms/FormContact";
import ScrollingText from "../features/ScrollingText";

function contact() {
  return (
    <>
      <BannerMain
        title={dataTextes.contact.banner.title}
        bgSrc={dataTextes.contact.banner.bgSrc}
        classNameDescription="md:items-start md:pl-20"
        classNameTitle="md:text-9xl"
      />
      <FormContact />
      <ScrollingText text="le laboratoire créatif" className="bg-black" />
    </>
  );
}

export default contact;
