import Image from "next/image";
import React from "react";

function loading() {
  return (
    <figure className="absolut top-0 left-0 size-full h-screen z-90 flex justify-center items-center bg-black">
      <Image
        src="/images/logo/logo.webp"
        alt="loading"
        width={100}
        height={100}
        className="opacity-pulse"
      />
    </figure>
  );
}

export default loading;
// créer l'animation lors de l'apparition de cette page loading !!!!!!!!!