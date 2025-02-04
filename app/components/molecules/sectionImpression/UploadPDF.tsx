import SectionCitation from "../sectionsNative/sectionCitation/SectionCitation";
import dataTextes from "../../../data/dataTextes";
import Btn from "../../atoms/buttons/Btn";

function DownloadPDF() {
  return (
    <>
      <SectionCitation
        className="lg:w-[90vw]"
        classNameHr="hidden"
        src={dataTextes.impression.uploadPDF.src}
        text={dataTextes.impression.uploadPDF.text}
        classNameMain="py-14"
      >
        <Btn className="text-white border px-4 py-2 rounded-full text-4xl">
          Download
        </Btn>
      </SectionCitation>
    </>
  );
}

export default DownloadPDF;
