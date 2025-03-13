import Carousel from "@/app/features/Carrousel";
import React from "react";
import datas from "@/app/data/datas";

function LaboratoireCreatif() {
  const customSettings = {
    dots: false,
    slidesToShow: 1,
    // slidesToScroll: 1,
    // autoplay: true,
    autoplaySpeed: 0,
    speed: 2000, // Vitesse de défilement continue
    cssEase: "linear", // Défilement linéaire
    infinite: true, // Défilement infini
  };

  const texts = datas.home.laboratoireSubstanceGraphique.texts.map(
    (item) => item.text
  );
  return (
    <section className="h- bg-black">
      <Carousel texts={texts} className="" settings={customSettings} />
    </section>
  );
}

export default LaboratoireCreatif;
