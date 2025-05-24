import Btn from "../../atoms/buttons/Btn";
import SlideUpReveal from "@/app/features/SlideUpReveal";
import datas from "@/app/data/datas";

function PartenaireIdeal() {
  // Récupérer le texte complet
  const fullText = datas.impression.partenaireIdeal.text;

  // Diviser le texte en deux parties à partir du 2ème point
  const sentences = fullText.split(". "); // Diviser le texte en phrases
  const firstPart = sentences.slice(0, 2).join(". "); // Les deux premières phrases
  const secondPart = sentences.slice(2).join(". "); // Tout le reste du texte

  return (
    <section
      className="relative parallaxe2 -z-10"
      style={{ backgroundImage: 'url("/images/imprimerie/goutes.webp")' }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 to-transparent z-10 bg-[#62033F]"></div>
      <SlideUpReveal
        className="relative parallaxe2 z-20 h-auto   "
        style={{ backgroundImage: 'url("/images/imprimerie/goutes.webp")' }}
      >
        <section className="flex z-20 flex-col items-center justify-center gap-20 w-full text-center py-28 ">
          <h1 className="text-center text-white font-bold text-3xl sm:text-4xl md:text-5xl px-2 md:px-0 ">
            {datas.impression.partenaireIdeal.title}
          </h1>
          {/* Premier paragraphe */}
          <p className="px-2 md:px-5 text-white text-semibold sm:text-xl  tracking-wide max-w-[900px] 2xl:max-w-[1100px] 2xl:text-2xl">
            {firstPart}.
          </p>
          {/* Deuxième paragraphe */}
          <p className="px-2 md:px-5 text-white text-semibold sm:text-xl  tracking-wide max-w-[900px] 2xl:max-w-[1100px] 2xl:text-2xl">
            {secondPart}
          </p>
          <Btn
            href="/contact"
            className=" text-white py-3 px-5 rounded-full   text-xl border-2 duration-300 hover:scale-110 hover:bg-white hover:text-black"
          >
            Devis gratuit
          </Btn>
        </section>
      </SlideUpReveal>
    </section>
  );
}

export default PartenaireIdeal;
