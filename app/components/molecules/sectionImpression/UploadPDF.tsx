import SectionCitation from "../sectionsNative/sectionCitation/SectionCitation";
import dataTextes from "../../../data/dataTextes";
import Btn from "../../atoms/buttons/Btn";

function DownloadPDF() {
  return (
    <>
      <SectionCitation
        classNameHr="hidden"
        src={dataTextes.impression.uploadPDF.src}
        text={dataTextes.impression.uploadPDF.text}
        className="lg:w-[90vw] lg:text-3xl"
        classNameMain="py-14"
      >
        <Btn className="text-white border-2 px-4 py-2 rounded-full text-4xl">
          Download
        </Btn>
      </SectionCitation>
    </>
  );
}

export default DownloadPDF;
