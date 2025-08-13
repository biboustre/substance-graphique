import React from "react";
import dataTableau from "../../../data/datas";

function Tableau() {
  return (
    <section className="bg-black py-10">
      <section className=" px-2 mx-auto rounded-xl overflow-hidden sm:px-14 lg:w-[75%] max-w-[1200px]">
        {dataTableau.qrCode.tableau.map((text, index) => (
          <p
            key={index}
            className={`text-slate-300 text-center py-2 font-montserrat ${
              index % 2 === 0 ? "bg-zinc-900" : "bg-slate-700"
            }`}
          >
            {text}
          </p>
        ))}
      </section>
      <p className="text-white text-lg py-20 text-center max-w-4xl mx-auto font-montserrat">*Lors de notre entretient, nous définiront la solution de QR code la plus adapté pour votre activité. La personnalisation des solutions ne représentent pas le même travail, pour une page multi liens, cela nous demandera plus de travail que pour un simple lien map par exemple et donc nous adaptons nos tarifs en fonction de la demande. </p>
    </section>
  );
}

export default Tableau;
