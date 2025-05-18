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
    </section>
  );
}

export default Tableau;
