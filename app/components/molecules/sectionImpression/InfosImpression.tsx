// "use client";

// import React from "react";
// import Image from "next/image";
// import data from "@/app/data/datas";
// import SlideUpReveal from "@/app/features/SlideUpReveal";

// function InfosImpression() {
//   return (
//     <SlideUpReveal
//       className="relative h-auto flex flex-col items-center py-20 px-1 md:px-0 xl:py-32"
//       src="/images/native/bg-comportement-substance.webp"
//     >
//       <section className="flex flex-col gap-20 md:flex-row md:gap-2 xl:gap-10">
//         {data.impression.infosImpression.icons.map((icon, index) => (
//           <figure
//             key={index}
//             className="flex flex-col items-center gap-3 text-center text-white"
//           >
//             <Image
//               src={icon.src}
//               alt="icon"
//               width={200}
//               height={200}
//               quality={80}
//               loading="lazy"
//               className="w-32 h-32 md:w-16 md:h-16"
//             />
//             <figcaption className="space-y-4">
//               <h2 className="font-bold text-[20px] md:text-[14px] lg:text-[20px] 2xl:text-[24px]">
//                 {icon.title}
//               </h2>
//               <p className="md:text-[14px] lg:text-[16px] 2xl:text-[20px]">{icon.text}</p>
//             </figcaption>
//           </figure>
//         ))}
//       </section>
//     </SlideUpReveal>
//   );
// }

// export default InfosImpression;

"use client";

import React from "react";
import Image from "next/image";
import data from "@/app/data/datas";
import SlideUpReveal from "@/app/features/SlideUpReveal";

function InfosImpression() {
  return (
    <SlideUpReveal
      className="relative h-auto flex flex-col items-center py-20 px-1 md:px-0 xl:py-32"
      src="/images/native/bg-comportement-substance.webp"
    >
      <section className="flex flex-col gap-20 md:gap-32 xl:flex-row  xl:gap-10">
        {data.impression.infosImpression.icons.map((icon, index) => (
          <section key={index} className="flex flex-col items-center lg:gap-5 text-white ">
            <figure
              key={index}
              className="flex flex-col items-center gap-2 text-center  xl:h-[150px] 2xl:h-[190px]"
            >
              <Image
                src={icon.src}
                alt="icon"
                width={200}
                height={200}
                quality={80}
                loading="lazy"
                className="w-32 h-32 lg:w-16 lg:h-16 2xl:w-24 2xl:h-24"
              />
              <figcaption className="">
                <h2 className="font-bold text-[20px] md:text-[30px] md:w-[340px] xl:w-auto xl:text-[20px] 2xl:text-[24px]  xl:max-w-[240px]">
                  {icon.title}
                </h2>
              </figcaption>
            </figure>
            <p className="text-center text-[18px] md:text-[22px] sm:w-[320px] xl:w-auto xl:text-[18px] 2xl:text-[20px] 2xl:font-medium">
              {icon.text}
            </p>
          </section>
        ))}
      </section>
    </SlideUpReveal>
  );
}

export default InfosImpression;
