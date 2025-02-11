import React from "react";
import BannerMain from "../components/molecules/banner/BannerMain";
import dataTextes from "../data/dataTextes";
import FormContact from "../components/organisms/FormContact";

function page() {
  return (
    <>
      <BannerMain
        title={dataTextes.contact.banner.title}
        bgSrc={dataTextes.contact.banner.bgSrc}
        classNameDescription="md:items-start md:pl-20"
        classNameTitle="md:text-9xl"
      />
      <FormContact />
    </>
  );
}

export default page;
