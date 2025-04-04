import SectionCitation from "../sectionsNative/SectionCitation";
import datas from "../../../data/datas";
import Btn from "../../atoms/buttons/Btn";
import Link from "next/link";

function DownloadPDF() {
  return (
    <>
      <SectionCitation
      style={{backgroundImage: 'url("/images/imprimerie/banniere-pdf.webp")'}}
        classNameHr="hidden"
        // src={datas.impression.uploadPDF.src}
        text={datas.impression.uploadPDF.text}
        classNameText="lg:w-[90vw] lg:text-3xl 2xl:text-4xl"
        classNameMain="py-14 2xl:h-[50vh] flex flex-col items-center justify-center parallaxe2"
      >
        <Link href={datas.impression.uploadPDF.pdf} download>
          <Btn className="text-white border-2 px-4 py-2 rounded-full text-4xl">
            Download
          </Btn>
        </Link>
      </SectionCitation>
    </>
  );
}

export default DownloadPDF;
