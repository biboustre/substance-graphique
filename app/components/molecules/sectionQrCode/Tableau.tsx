import React from "react";
import dataTableau from "../../../data/dataTextes";

function Tableau() {

  return (
    <section className="bg-black py-10">
      <section className="w-[95%] mx-auto rounded-xl overflow-hidden">
        {dataTableau.qrCode.tableau.map((text, index) => (
          <p
            key={index}
            className={`text-black text-lg pl-5 sm:pl-10 w-full py-2 ${
              index % 2 === 0 ? "bg-zinc-300" : "bg-white"
            }`}
          >
            {text}
          </p>
        ))}
      </section>
    </section>
  );
}

export default Tableau;
