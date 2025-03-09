import Image from "next/image";
import datas from "../../../../data/datas";
import JaugeSecurite from "@/app/components/atoms/JaugeSecurite";
import SlideUpReveal from "@/app/features/SlideUpReveal";

function SectionJaugeSecurite() {
  return (
    <section
      className="relative z-10 lg:py- parallaxe2"
      style={{ backgroundImage: 'url("/images/wave ok.webp")' }}
    >
      {/* <figure>
        <Image
          src={datas.qrCode.securitéScanQr.jaugeSecurite.bgSrc}
          alt="jauge securite"
          fill
          style={{ objectFit: "cover" }}
          loading="lazy"
          quality={80}
          className="-z-10"
        />
      </figure> */}
      <SlideUpReveal>
        <section className="flex flex-col items-center gap-20 py-40 lg:flex-row lg:justify-start max-w-[1700px] mx-auto lg:relative">
          <figure>
            <Image
              src={datas.qrCode.securitéScanQr.jaugeSecurite.imgSrc}
              alt="jauge securite"
              width={700}
              height={700}
              quality={80}
              loading="lazy"
            />
          </figure>
          <section className="flex flex-col items-center gap-10 lg:items-end lg:absolute lg:right-0">
            {datas.qrCode.securitéScanQr.jaugeSecurite.categorieSecurité.map(
              (jauge, index) => (
                <JaugeSecurite
                  text={jauge.title}
                  pourcentage={jauge.pourcentage}
                  key={index}
                  className={`${index % 2 === 0 ? "lg:mr-48" : "lg:mr-5"}`}
                />
              )
            )}
          </section>
        </section>
      </SlideUpReveal>
    </section>
  );
}

export default SectionJaugeSecurite;
