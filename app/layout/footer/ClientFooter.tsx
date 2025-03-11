"use client";

import React from "react";
import Footer from "./Footer";
import { usePathname } from "next/navigation";

function ClientFooter() {
  const pathname = usePathname();
  const isAptitudesPage = pathname === "/aptitudes";

  return (
    <>
      <Footer className={isAptitudesPage ? "hidden" : ""} classNameTexts={isAptitudesPage ? "flex-row" : ""} />
    </>
  );
}

export default ClientFooter;
