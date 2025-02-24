import React from "react";
import data from "@/app/data/datas";

function ExperiencesImpression() {
  const infos = data.impression.citation.ifnfos;
  return (
    <section className="w-full uppercase flex flex-col items-center justify-center gap-20 text-white font-bigNoodle tracking-wider md:flex-row">
      {infos.map((info, index) => (
        <section key={index} className="">
          <h1 className="text-6xl ">{info.number}</h1>
          <p className="text-2xl tracking-widest font-bold text-zinc-400">
            {info.text}
          </p>
        </section>
      ))}
    </section>
  );
}

export default ExperiencesImpression;
