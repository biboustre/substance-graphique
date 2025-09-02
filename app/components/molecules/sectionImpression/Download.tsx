import SectionCitation from "../sectionsNative/SectionCitation";
import datas from "../../../data/datas";
import Btn from "../../atoms/buttons/Btn";
import Link from "next/link";

function DownloadPDF() {
  return (
    <>
      <SectionCitation
        classNameHr="hidden"
        src={datas.impression.uploadPDF.src}
        srcMobile={datas.impression.uploadPDF.srcMobile}
        text={datas.impression.uploadPDF.text}
        classNameText="md:text-3xl font-bold max-w-[700px] 2xl:max-w-[1100px] lg:w-[90vw] 2xl:text-5xl"
        classNameMain="py-14 2xl:h-[50vh]  flex flex-col items-center justify-center parallaxe2"
      >
        <Link href={datas.impression.uploadPDF.pdf} download>
          <Btn className="px-4 py-3 border-2 text-center text-white text-xl font-bold font-montserrat rounded-full w-40 mt-10 2xl:mt-20 hover:bg-white hover:text-black hover:scale-110 duration-300">
            Download
          </Btn>
        </Link>
      </SectionCitation>
    </>
  );
}

export default DownloadPDF;
