import React from "react";
import Slider, { Settings } from "react-slick"; // librairie react pour carousel ainsi que les settings
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";
import Link from "next/link";

interface ImageData {
  src: string;
  href?: string;
  alt: string;
}

interface CarouselProps {
  images?: ImageData[];
  texts?: string[];
  settings?: Settings;
  className?: string;
  children?: React.ReactNode;
}

const Carousel: React.FC<CarouselProps> = ({
  images,
  settings,
  texts,
  className,
  children,
}) => {
  // paramtres par default du comportement du carousel
  const defaultSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: false,
    centerMode: true,
    centerPadding: "30%",
    responsive: [
      {
        breakpoint: 800,
        settings: {
          slidesToShow: 1,
          centerPadding: "0",
        },
      },
    ],
  };

  const mergedSettings = { ...defaultSettings, ...settings };

  return (
    <>
      <Slider {...mergedSettings}>
        {images &&
          images.map((image, index) => (
            <section key={index} className="px-2 py-10">
              {image.src ? (
                image.href ? (
                  <Link
                    href={image.href}
                    className=" h-auto w-full flex justify-center items-center"
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={150}
                      height={150}
                      className="object-cover hover:scale-150 duration-300 ease-in-out"
                    />
                  </Link>
                ) : (
                  <figure className=" h-[400px] w-full flex justify-center items-center">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={300}
                      height={300}
                      className="object-cover hover:scale-150 duration-300 ease-in-out"
                    />
                  </figure>
                )
              ) : null}
            </section>
          ))}
          {texts &&
            texts.map((text, index) => (
              <section
                key={index}
                className={` w-full text-center xl:py-10 ${className}`}
              >
                <p className="text-white text-2xl lg:text-2xl  px-10 w-full text-center ">
                  {text}
                </p>
              </section>
            ))}
        {children}
      </Slider>

      {/* Pour styliser les classe de la librairie react-slick */}
      <style jsx global>{`
        .slick-center p {
          opacity: 1 !important;
          transform: scale(1) !important;
        }
        .slick-slide p {
          opacity: 0.4;
          transform: scale(0.8);
        }
        .slick-dots li button:before {
          color: white;
        }
        .slick-dots li.slick-active button:before {
          color: white !important;
        }

        .slick-slider {
          padding-bottom: 50px;
        }

        @media (max-width: 600px) {
          .slick-center figure {
            opacity: 1 !important;
            transform: scale(1) !important;
          }
          .slick-slide:not(.slick-center) figure {
            display: none;
            opacity: 0.5;
            transform: scale(0.8);
          }
        }
      `}</style>
    </>
  );
};

export default Carousel;
