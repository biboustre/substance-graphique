import React from "react";
import Slider, { Settings } from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";
import Link from "next/link";
import TextDuCarrousel from "../components/molecules/carrousel/TextDuCarrousel";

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
  const defaultSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    // autoplay: true,
    // autoplaySpeed: 2000,
    arrows: false,
    centerMode: true,
    centerPadding: "30%",
    adaptiveHeight: true,
    touchThreshold: 60,
    // responsive: [
    //   {
    //     breakpoint: 950,
    //     settings: {
    //       slidesToShow: 1,
    //       centerPadding: "0",
    //       centerMode: false,
    //     },
    //   },
    // ],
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
                  <figure className=" h-auto w-full flex justify-center items-center">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={150}
                      height={150}
                      className="object-cover hover:scale-150 duration-300 ease-in-out"
                    />
                  </figure>
                )
              ) : null}
            </section>
          ))}
        {texts &&
          texts.map((text, index) => (
            <TextDuCarrousel
              key={index}
              text={text}
              className={`w-full text-center xl:py-10  ${className}`}
            />
          ))}
        {children}
      </Slider>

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

        .slick-slider,
        .slick-list,
        .slick-track {
          transition: height 0.5s cubic-bezier(0.4, 0, 0.2, 1);
        }

        @media (max-width: 600px) {
          .slick-center figure {
            opacity: 1 !important;
            transform: scale(1) !important;
          }
          .slick-slide:not(.slick-center) figure {
            // display: none;
            // opacity: 0.5;
            transform: scale(0.8);
          }
        }
      `}</style>
    </>
  );
};

export default Carousel;
