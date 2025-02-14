"use client";

import React, { useRef } from "react";
import Btn from "../../atoms/buttons/Btn";
import Image from "next/image";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import dataTextes from "@/app/data/dataTextes";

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
//   {
//     id: 9,
//     title: "multi URL",
//     imgSrc: "/images/QR/qr multi.webp",
//     altIcon: "QR Code 2",
//     alt: "QR Code 1",
//     subtitle: "QR Code 1",
//     text: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
//     iconSrc: "/images/imprimerie/icone/vcard.png",
//   },
// ];

function UtilisationDeQrCode() {
  const sliderRef = useRef<Slider | null>(null);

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
    <section className="text-white bg-black py-28 border-y-2 px-3 md:px-10">
      <section className="max-w-[1500px] mx-auto md:px-5">
        <h1 className="text-3xl font-bold pb-14">
          Utilisations courantes de QR Codes
        </h1>
        <p className="text-xl text-slate-400 pb-6">
          Différentes solutions s&apos;offrent à vous, voici ici quelques
          exemples,
        </p>

        <section className="flex flex-wrap justify-center lg:justify-start gap-5 mb-10">
          {dataTextes.qrCode.sliderQrCode.map((btn, index) => (
            <Btn
              key={btn.id}
              className="rounded-full w-44 border py-3 px-5 text-xl font-bigNoodle bg-black text-white flex items-center justify-center gap-3 md:w-auto"
              onClick={() => handleBtnClick(index)}
            >
              <Image src={btn.iconSrc} alt={btn.title} width={25} height={25} />
              <span>{btn.title}</span>
            </Btn>
          ))}
        </section>

        <Slider ref={sliderRef} {...settings} className="">
          {dataTextes.qrCode.sliderQrCode.map((item) => (
            <section key={item.id} className="sm:p-4 md:pt-0 h-auto lg:px-28">
              <Image
                src={item.imgSrc}
                alt={item.alt}
                width={700}
                height={700}
                className="mx-auto md:w-1/2"
              />
              <aside className=" md:w-1/2 xl:pt-28">
                <section className="flex items-center border-b-2 pb-4 mt-4 md:mt-0">
                  <h2 className="text-4xl font-bold  uppercase font-bigNoodle tracking-wider md:text-5xl">
                    {item.title}
                  </h2>
                  <Image
                    src={item.iconSrc}
                    alt={item.altIcon}
                    width={50}
                    height={50}
                    className="mx-auto h-[65px] w-[65px]"
                  />
                </section>
                <h3 className="text-xl  mt-8 mb-6 font-bold sm:text-2xl">
                  {item.subtitle}
                </h3>
                <span className="text-base mt-4 text-slate-200 lg:text-xl">
                  {item.text}
                </span>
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
          @media (min-width: 1280px) {
            .slick-slide > div > section {
              align-items: flex-start;
            }
          }
      }
      `}</style>
    </section>
  );
}

export default UtilisationDeQrCode;
