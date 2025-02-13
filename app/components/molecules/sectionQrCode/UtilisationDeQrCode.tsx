// "use client";

// import React, { useState } from "react";
// import Btn from "../../atoms/buttons/Btn";
// import Image from "next/image";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// const sliderQrCode = [
//   {
//     id: 1,
//     title: "carte de visite",
//     imgSrc: "/images/QR/qr v card.webp",
//     altIcon: "QR Code 1",
//     alt: "QR Code 1",
//     subtitle: "le chocolat chaud c'est pas mal non plus",
//     text: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
//     iconSrc: "/images/imprimerie/icone/vcard.png",
//   },
//   {
//     id: 2,
//     title: "qr réseaux",
//     imgSrc: "/images/QR/qr reseux.webp",
//     altIcon: "QR Code 2",
//     alt: "QR Code 1",
//     subtitle: "QR Code 1",
//     text: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
//     iconSrc: "/images/imprimerie/icone/vcard.png",
//   },
//   {
//     id: 3,
//     title: "qr paiement",
//     imgSrc: "/images/QR/qr paiement.webp",
//     altIcon: "QR Code 1",
//     alt: "QR Code 1",
//     subtitle: "le chocolat chaud c'est pas mal non plus",
//     text: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
//     iconSrc: "/images/imprimerie/icone/vcard.png",
//   },
//   {
//     id: 4,
//     title: "maps",
//     imgSrc: "/images/QR/qr map.webp",
//     altIcon: "QR Code 2",
//     alt: "QR Code 1",
//     subtitle: "QR Code 1",
//     text: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
//     iconSrc: "/images/imprimerie/icone/vcard.png",
//   },
//   {
//     id: 5,
//     title: "menu",
//     imgSrc: "/images/QR/qr menu.webp",
//     altIcon: "QR Code 1",
//     alt: "QR Code 1",
//     subtitle: "le chocolat chaud c'est pas mal non plus",
//     text: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
//     iconSrc: "/images/imprimerie/icone/vcard.png",
//   },
//   {
//     id: 6,
//     title: "url",
//     imgSrc: "/images/QR/qr url.webp",
//     altIcon: "QR Code 2",
//     alt: "QR Code 1",
//     subtitle: "QR Code 1",
//     text: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
//     iconSrc: "/images/imprimerie/icone/vcard.png",
//   },
//   {
//     id: 7,
//     title: "coupons",
//     imgSrc: "/images/QR/qr coupon.webp",
//     altIcon: "QR Code 1",
//     alt: "QR Code 1",
//     subtitle: "le chocolat chaud c'est pas mal non plus",
//     text: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
//     iconSrc: "/images/imprimerie/icone/vcard.png",
//   },
//   {
//     id: 8,
//     title: "wifi",
//     imgSrc: "/images/QR/qr wifi.webp",
//     altIcon: "QR Code 2",
//     alt: "QR Code 1",
//     subtitle: "QR Code 1",
//     text: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
//     iconSrc: "/images/imprimerie/icone/vcard.png",
//   },
// ];

// function UtilisationDeQrCode() {
//   // Initialisez selectedId avec l'ID du premier élément du carrousel
//   const [selectedId, setSelectedId] = useState<number>(sliderQrCode[0].id);

//   const handleBtnClick = (id: number) => {
//     setSelectedId(id);
//   };

//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//   };

//   return (
//     <section className="text-white bg-black py-28 border-y-2 px-2 md:px-10">
//       <section className="max-w-[1800px] mx-auto md:px-5">
//         <h1 className="text-3xl font-bold pb-14">
//           Utilisations courantes de QR Codes
//         </h1>
//         <p className="text-xl text-slate-400 pb-6">
//           Différentes solutions s&apos;offrent à vous, voici ici quelques
//           exemples,
//         </p>

//         <section className="flex flex-wrap gap-5 mb-10">
//           {sliderQrCode.map((btn) => (
//             <Btn
//               key={btn.id}
//               className="rounded-full border py-3 px-5 text-xl font-bigNoodle bg-black text-white flex items-center justify-center gap-3"
//               onClick={() => handleBtnClick(btn.id)}
//             >
//               <Image src={btn.iconSrc} alt={btn.title} width={25} height={25} />
//               <span>{btn.title}</span>
//             </Btn>
//           ))}
//         </section>

//         <Slider {...settings}>
//           {sliderQrCode.map((item) => (
//             <section key={item.id} className={`p-4 h-[600px] w-full`}>
//               <Image
//                 src={item.imgSrc}
//                 alt={item.alt}
//                 width={500}
//                 height={500}
//                 className="mx-auto"
//               />
//               <aside>
//                 <h2 className="text-2xl font-bold mt-4">{item.title}</h2>
//                 <h3 className="text-xl text-slate-400 mt-2">{item.subtitle}</h3>
//                 <p className="text-lg mt-4">{item.text}</p>
//               </aside>
//             </section>
//           ))}
//         </Slider>
//       </section>
//     </section>
//   );
// }

// export default UtilisationDeQrCode;
"use client";

import React, { useRef } from "react";
import Btn from "../../atoms/buttons/Btn";
import Image from "next/image";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const sliderQrCode = [
  {
    id: 1,
    title: "carte de visite",
    imgSrc: "/images/QR/qr v card.webp",
    altIcon: "QR Code 1",
    alt: "QR Code 1",
    subtitle: "le chocolat chaud c'est pas mal non plus",
    text: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    iconSrc: "/images/imprimerie/icone/vcard.png",
  },
  {
    id: 2,
    title: "qr réseaux",
    imgSrc: "/images/QR/qr reseux.webp",
    altIcon: "QR Code 2",
    alt: "QR Code 1",
    subtitle: "QR Code 1",
    text: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    iconSrc: "/images/imprimerie/icone/vcard.png",
  },
  {
    id: 3,
    title: "qr paiement",
    imgSrc: "/images/QR/qr paiement.webp",
    altIcon: "QR Code 1",
    alt: "QR Code 1",
    subtitle: "le chocolat chaud c'est pas mal non plus",
    text: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    iconSrc: "/images/imprimerie/icone/vcard.png",
  },
  {
    id: 4,
    title: "maps",
    imgSrc: "/images/QR/qr map.webp",
    altIcon: "QR Code 2",
    alt: "QR Code 1",
    subtitle: "QR Code 1",
    text: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    iconSrc: "/images/imprimerie/icone/vcard.png",
  },
  {
    id: 5,
    title: "menu",
    imgSrc: "/images/QR/qr menu.webp",
    altIcon: "QR Code 1",
    alt: "QR Code 1",
    subtitle: "le chocolat chaud c'est pas mal non plus",
    text: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    iconSrc: "/images/imprimerie/icone/vcard.png",
  },
  {
    id: 6,
    title: "url",
    imgSrc: "/images/QR/qr url.webp",
    altIcon: "QR Code 2",
    alt: "QR Code 1",
    subtitle: "QR Code 1",
    text: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    iconSrc: "/images/imprimerie/icone/vcard.png",
  },
  {
    id: 7,
    title: "coupons",
    imgSrc: "/images/QR/qr coupon.webp",
    altIcon: "QR Code 1",
    alt: "QR Code 1",
    subtitle: "le chocolat chaud c'est pas mal non plus",
    text: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    iconSrc: "/images/imprimerie/icone/vcard.png",
  },
  {
    id: 8,
    title: "wifi",
    imgSrc: "/images/QR/qr wifi.webp",
    altIcon: "QR Code 2",
    alt: "QR Code 1",
    subtitle: "QR Code 1",
    text: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    iconSrc: "/images/imprimerie/icone/vcard.png",
  },
];

function UtilisationDeQrCode() {
  const sliderRef = useRef<Slider>(null);

  const handleBtnClick = (index: number) => {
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
    <section className="text-white bg-black py-28 border-y-2 px-2 md:px-10">
      <section className="max-w-[1800px] mx-auto md:px-5">
        <h1 className="text-3xl font-bold pb-14">
          Utilisations courantes de QR Codes
        </h1>
        <p className="text-xl text-slate-400 pb-6">
          Différentes solutions s&apos;offrent à vous, voici ici quelques
          exemples,
        </p>

        <section className="flex flex-wrap gap-5 mb-10">
          {sliderQrCode.map((btn, index) => (
            <Btn
              key={btn.id}
              className="rounded-full border py-3 px-5 text-xl font-bigNoodle bg-black text-white flex items-center justify-center gap-3"
              onClick={() => handleBtnClick(index)}
            >
              <Image src={btn.iconSrc} alt={btn.title} width={25} height={25} />
              <span>{btn.title}</span>
            </Btn>
          ))}
        </section>

        <Slider ref={sliderRef} {...settings} className="">
          {sliderQrCode.map((item) => (
            <section key={item.id} className="p-4 h-auto ">
              <Image
                src={item.imgSrc}
                alt={item.alt}
                width={700}
                height={700}
                className="mx-auto"
              />
              <aside className="">
                <h2 className="text-2xl font-bold mt-4">{item.title}</h2>
                <h3 className="text-xl text-slate-400 mt-2">{item.subtitle}</h3>
                <p className="text-lg mt-4">{item.text}</p>
              </aside>
            </section>
          ))}
        </Slider>
      </section>
      <style jsx global>{`
        .slick-slide > div > section {
          display: flex !important;
          flex-direction: row-reverse;
          justify-content: center;
          align-items: center;
        }
          @media (max-width: 768px) {
            .slick-slide > div > section {
              display: flex !important;
              flex-direction: column;
              justify-content: center;
              align-items: center;
            }
          }
      `}</style>
    </section>
  );
}

export default UtilisationDeQrCode;
