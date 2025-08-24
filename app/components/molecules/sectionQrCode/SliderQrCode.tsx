// "use client";

// import React, { useRef, useState } from "react";
// import Image from "next/image";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import data from "@/app/data/datas";

// function SliderQrCode() {
//   const sliderRef = useRef<Slider | null>(null);
//   const [activeButton, setActiveButton] = useState<number | null>(null); // État pour suivre le bouton actif

//   const handleBtnClick = (index: number) => {
//     setActiveButton(index); // Met à jour le bouton actif
//     if (sliderRef.current) {
//       sliderRef.current.slickGoTo(index);
//     }
//   };

//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//   };

//   return (
//     <section className="text-white bg-black py-28 px-3 md:px- font-montserrat">
//       <section className="max-w-[1500px] mx-auto md:px-5">
//         <h1 className="text-3xl text-center md:text-start font-bold pb-14">
//           Utilisations courantes de QR Codes
//         </h1>
//         <p className="text-xl text-center md:text-start text-slate-400 pb-6">
//           Différentes solutions s&apos;offrent à vous, voici ici quelques
//           exemples,
//         </p>

//         <section className="hidden lg:flex lg:justify-start flex-wrap gap-5 mb-10">
//           {data.qrCode.sliderQrCode.map((btn, index) => (
//             <button
//               key={btn.id}
//               className={`rounded-full w-44 border py-3 px-5 text-xl font-bigNoodle flex items-center justify-center gap-3 md:w-auto ${
//                 activeButton === index
//                   ? "bg-white text-black" // Styles pour le bouton actif
//                   : "bg-black text-white" // Styles pour les autres boutons
//               }`}
//               onClick={() => handleBtnClick(index)}
//             >
//               <Image
//                 className={`${
//                   activeButton === index ? "filter invert" : ""
//                 }`}
//                 src={btn.iconSrc}
//                 alt={btn.title}
//                 width={25}
//                 height={25}
//               />
//               <span>{btn.title}</span>
//             </button>
//           ))}
//         </section>

//         <Slider ref={sliderRef} {...settings} className="">
//           {data.qrCode.sliderQrCode.map((item, index) => (
//             <section key={item.id} className="sm:py-4 md:pt-0 h-auto xl:px-16">
//               <figure className=" md:w-1/2">
//                 <Image
//                   src={item.imgSrc}
//                   alt={item.alt}
//                   width={500}
//                   height={500}
//                   className="md:h-[550] lg:h-[600px] lg:w-[600px]"
//                   loading="lazy"
//                 />
//               </figure>

//               <aside className=" md:w-1/2 xl:pt-28">
//                 <section className="flex items-center border-b-2 pb-4 mt-4 md:mt-0">
//                   <h2 className="text-3xl  uppercase font-bigNoodle tracking-wider md:text-6xl 2xl:text-7xl">
//                     {item.title}
//                   </h2>
//                   <Image
//                     src={item.iconSrc}
//                     alt={item.altIcon}
//                     width={50}
//                     height={50}
//                     className={`mx-auto h-[45px] w-[45px]  ${
//                       [2, 6, 8].includes(index) ? "w-[60px] 2xl:w-[70px]" : ""
//                     }`}
//                     loading="lazy"
//                   />
//                 </section>
//                 <h3 className="text-xl text-center md:text-start mt-8 mb-6 font-bold sm:text-2xl md:text-3xl 2xl:text-4xl">
//                   {item.subtitle}
//                 </h3>
//                 <p className="text-base text-center max-w-[400px] md:text-start mt-4 text-slate-200 lg:text-[16px] 2xl:text-xl md:max-w-[800px]">
//                   {item.text}
//                 </p>
//               </aside>
//             </section>
//           ))}
//         </Slider>
//       </section>
//       <style jsx global>{`
//         .slick-slide > div > section {
//           display: flex !important;
//           flex-direction: row-reverse;
//           justify-content: center;
//           align-items: center;
//         }

//         .slick-slider {
//           padding-bottom: 50px;
//         }

//         .slick-dots li button:before {
//           color: white;
//         }
//         .slick-dots li.slick-active button:before {
//           color: white !important;
//         }
//         @media (max-width: 768px) {
//           .slick-slide > div > section {
//             display: flex !important;
//             flex-direction: column;
//             justify-content: center;
//             align-items: center;
//           }
//         }
//           @media (min-width: 1280px) {
//             .slick-slide > div > section {
//               align-items: flex-start;
//             }
//           }
//       }
//       `}</style>
//     </section>
//   );
// }

// export default SliderQrCode;

"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Slider from "react-slick";
import { motion } from "framer-motion";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import data from "@/app/data/datas";

function SliderQrCode() {
  const sliderRef = useRef<Slider | null>(null);
  const [activeButton, setActiveButton] = useState<number | null>(null);

  const handleBtnClick = (index: number) => {
    setActiveButton(index);
    if (sliderRef.current) {
      sliderRef.current.slickGoTo(index);
    }
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <motion.section
      className="text-white bg-black py-28 px-3 md:px- font-montserrat"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <section className="max-w-[1500px] mx-auto md:px-5">
        <motion.h1
          className="text-3xl text-center md:text-start font-bold pb-14"
          variants={{
            hidden: { opacity: 0, y: 100 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.7, delay: 0 },
            },
          }}
        >
          Utilisations courantes de QR Codes
        </motion.h1>
        <motion.p
          className="text-xl text-center md:text-start text-slate-400 pb-6"
          variants={{
            hidden: { opacity: 0, y: 100 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.7, delay: 0.2 },
            },
          }}
        >
          Différentes solutions s&apos;offrent à vous, voici ici quelques
          exemples,
        </motion.p>

        <motion.section
          className="hidden lg:flex lg:justify-start flex-wrap gap-5 mb-10"
          variants={{
            hidden: { opacity: 0, y: 100 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.7, delay: 0.4 },
            },
          }}
        >
          {data.qrCode.sliderQrCode.map((btn, index) => (
            <button
              key={btn.id}
              className={`rounded-full w-44 border py-3 px-5 text-xl font-bigNoodle flex items-center justify-center gap-3 md:w-auto ${
                activeButton === index
                  ? "bg-white text-black"
                  : "bg-black text-white"
              }`}
              onClick={() => handleBtnClick(index)}
            >
              <Image
                className={`${activeButton === index ? "filter invert" : ""}`}
                src={btn.iconSrc}
                alt={btn.title}
                width={25}
                height={25}
              />
              <span>{btn.title}</span>
            </button>
          ))}
        </motion.section>

        <motion.div
          variants={{
            hidden: { opacity: 0, y: 100 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.7, delay: 0.6 },
            },
          }}
        >
          <Slider ref={sliderRef} {...settings} className="">
            {data.qrCode.sliderQrCode.map((item, index) => (
              <section
                key={item.id}
                className="sm:py-4 md:pt-0 h-auto xl:px-16"
              >
                <figure className="md:w-1/2">
                  <Image
                    src={item.imgSrc}
                    alt={item.alt}
                    width={500}
                    height={500}
                    className="md:h-[550] lg:h-[600px] lg:w-[600px]"
                    loading="lazy"
                  />
                </figure>
                <aside className="md:w-1/2 xl:pt-28">
                  <section className="flex items-center border-b-2 pb-4 mt-4 md:mt-0">
                    <h2 className="text-3xl uppercase font-bigNoodle tracking-wider md:text-6xl 2xl:text-7xl">
                      {item.title}
                    </h2>
                    <Image
                      src={item.iconSrc}
                      alt={item.altIcon}
                      width={50}
                      height={50}
                      className={`mx-auto h-[45px] w-[45px] ${
                        [2, 6, 8].includes(index) ? "w-[70px] 2xl:w-[70px]" : index === 4 ? "h-[50px] " : ""
                      }`}
                      loading="lazy"
                    />
                  </section>
                  <h3 className="text-xl text-center md:text-start mt-8 mb-6 font-bold sm:text-2xl md:text-3xl 2xl:text-4xl">
                    {item.subtitle}
                  </h3>
                  <section>
                    {item.text.split("\n\n").map((paragraph, i) => (
                      <p key={i} className="pb-6" style={{ lineHeight: 1.1 }}>
                        {paragraph.split("\n").map((line, j) => (
                          <React.Fragment key={j}>
                            {line}
                            {j < paragraph.split("\n").length - 1 && <br />}
                          </React.Fragment>
                        ))}
                      </p>
                    ))}
                  </section>
                </aside>
              </section>
            ))}
          </Slider>
        </motion.div>
      </section>
      <style jsx global>{`
        .slick-slide > div > section {
          display: flex !important;
          flex-direction: row-reverse;
          justify-content: center;
          align-items: center;
        }

        .slick-slider {
          padding-bottom: 50px;
        }

        .slick-dots li button:before {
          color: white;
        }
        .slick-dots li.slick-active button:before {
          color: white !important;
        }
        @media (max-width: 768px) {
          .slick-slide > div > section {
            display: flex !important;
            flex-direction: column;
            justify-content: center;
            align-items: center;
          }
        }
        @media (min-width: 1280px) {
          .slick-slide > div > section {
            align-items: flex-start;
          }
        }
      }
      `}</style>
    </motion.section>
  );
}

export default SliderQrCode;
