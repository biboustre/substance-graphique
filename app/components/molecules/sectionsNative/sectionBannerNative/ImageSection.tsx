// import Image from "next/image";
// import React from "react";

// interface NativeSectionImgProps {
//   imgSrc: string;
//   altText: string;
// }

// const NativeSectionImg: React.FC<NativeSectionImgProps> = ({ imgSrc, altText }) => {
//   return (
//     <section className="flex justify-center items-center w-full h-[30%] md:w-1/2 md:h-full lg:p-16">
//       <figure className="relative w-full h-full md:h-full">
//         <Image
//           src={imgSrc}
//           alt={altText}
//           fill
//           style={{ objectFit: "contain" }}
//           quality={80}
//           className="rounded-lg"
//           loading="lazy"
//         />
//       </figure>
//     </section>
//   );
// };

// export default NativeSectionImg;

import Image from "next/image";
import React from "react";

interface NativeSectionImgProps {
  imgSrc: string;
  altText: string;
  className?: string;
  width?: number | string;
  height?: number | string;
}

const imgSectionNative: React.FC<NativeSectionImgProps> = ({
  imgSrc,
  altText,
  className = "",
  width = "100%",
  height = "100%",
}) => {
  return (
    <section
      className={`flex justify-center items-center w-full h-[30%] md:w-1/2 md:h-full lg:p-16 ${className}`}
      style={{ width, height }}
    >
      <figure className={`relative size-full`}>
        <Image
          src={imgSrc}
          alt={altText}
          fill
          style={{ objectFit: "contain" }}
          quality={80}
          className="rounded-lg"
          loading="lazy"
        />
      </figure>
    </section>
  );
};

export default imgSectionNative;
