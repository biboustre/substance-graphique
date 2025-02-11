import React from "react";
import BannerMain from "../components/molecules/banner/BannerMain";
import dataTextes from "../data/dataTextes";
import ConnectiviteInstantanee from "../components/molecules/sectionQrCode/ConnectiviteInstantanee";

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
    </>
  );
}

export default page;
