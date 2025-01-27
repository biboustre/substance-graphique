import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";

interface CarrouselProps {
  images: string[];
}

const Carrousel: React.FC<CarrouselProps> = ({ images }) => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,
    centerMode: true,
    centerPadding: "30%",
    responsive: [
      {
        breakpoint: 600, // Taille md
        settings: {},
      },
    ],
  };

  return (
    <>
      <Slider {...settings} className="w-full">
        {images.map((image, index) => (
          <div key={index} className="">
            <figure className="h-[400px] w-full flex justify-center items-center">
              <Image
                src={image}
                alt={`Slide ${index}`}
                width={300}
                height={300}
              />
            </figure>
          </div>
        ))}
      </Slider>
      <style jsx global>{`
        .slick-center figure {
          opacity: 1 !important;
          transform: scale(1) !important;
        }
        .slick-slide figure {
          opacity: 0.4;
          transform: scale(0.8);
        }
        .slick-dots li button:before {
          color: white;
        }
          .slick-dots li.slick-active button:before {
          color: white !important;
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

export default Carrousel;
