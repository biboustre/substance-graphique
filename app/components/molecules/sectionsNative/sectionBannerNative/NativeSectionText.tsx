// import React from "react";
// import Btn from "../../atoms/buttons/Btn";

// interface NativeSectionTextProps {
//   title: string;
//   subtitle: string;
//   text: string;
//   href?: string;
// }

// const NativeSectionText: React.FC<NativeSectionTextProps> = ({
//   title,
//   subtitle,
//   text,
//   href,
// }) => {
//   return (
//     <section className="relative w-full h-[60%] md:w-1/2 gap-3 md:justify-center md:gap-5 flex flex-col justify-end pb-2 md:h-full xl:justify-start xl:pt-20 xl:pl-20">
//       <h1 className="text-5xl uppercase font-bigNoodle">{title}</h1>
//       <hr className="w-full border-t-2 border-white" />
//       <h2 className="text-xl font-semibold pl-2">{subtitle}</h2>
//       <p className="mt-4 text-[14px] font-semibold xl:pt-10 pl-2">{text}</p>
//       {href && (
//         <div className=" flex justify-center sm:justify-start sm:mt-10">
//           <Btn
//             href={href}
//             className="px-4 py-3 border-2 text-center text-white text-xl font-bold rounded-full w-40"
//           >
//             <span>Voir plus</span>
//           </Btn>
//         </div>
//       )}
//     </section>
//   );
// };

// export default NativeSectionText;

import React from "react";
import Btn from "../../../atoms/buttons/Btn";

interface NativeSectionTextProps {
  title: string;
  subtitle: string;
  text: string;
  href?: string;
}

const NativeSectionText: React.FC<NativeSectionTextProps> = ({
  title,
  subtitle,
  text,
  href,
}) => {
  return (
    <section className="relative w-full h-[60%] md:w-1/2 gap-3 md:justify-center md:gap-5 flex flex-col justify-end pb-2 md:h-full xl:justify-start xl:pt-20 xl:pl-20">
      <h1 className="text-5xl uppercase font-bigNoodle">{title}</h1>
      <hr className="w-full border-t-2 border-white" />
      <h2 className="text-xl font-semibold pl-2">{subtitle}</h2>
      <p className="mt-4 text-[14px] font-semibold xl:pt-10 pl-2">{text}</p>
      {href && (
        <div className="mt-auto md:mt-0 flex justify-center md:justify-start">
          <Btn
            href={href}
            className="px-4 py-3 border-2 text-center text-white text-xl font-bold rounded-full w-40"
          >
            <span>Voir plus</span>
          </Btn>
        </div>
      )}
    </section>
  );
};

export default NativeSectionText;
