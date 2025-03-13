"use client";

// import SlideUpReveal from "@/app/features/SlideUpReveal";
import React, { useRef, useEffect } from "react";
import datas from "@/app/data/datas";
import Image from "next/image";

function ComingSoon() {
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const { clientX, clientY } = event;
      const { innerWidth, innerHeight } = window;

      const moveX = (clientX / innerWidth - 0.5) * 100;
      const moveY = (clientY / innerHeight - 0.5) * 100;

      if (imageRef.current) {
        imageRef.current.style.transform = `translate(${moveX}px, ${moveY}px)`;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section className="bg-black h-auto">
      <Image
        src={datas.formation.comingSoon.srcSubstance}
        alt=""
        width={350}
        height={350}
        className="mx-auto pb-20"
      />
      <section className="relative h-auto flex flex-col items-center justify-center">
        <figure className="size-full">
          <Image
            src={datas.formation.comingSoon.bgSrc}
            alt={datas.formation.comingSoon.alt}
            fill
            className="size-full object-cover"
          />
        </figure>
        <section className="-ml-9  w-[110%] flex justify-center items-center overflow-visible relative lg:-ml-5">
          <figure ref={imageRef} className=" w-full h-full">
            <Image
              src={datas.formation.comingSoon.elementsEparpillés.src}
              alt=""
              width={1500}
              height={1500}
              className="size-full"
            />
          </figure>
        </section>
      </section>
    </section>
    // <section className="bg-black">
    //   <Image
    //     src={datas.formation.comingSoon.srcSubstance}
    //     alt=""
    //     width={350}
    //     height={350}
    //     className="mx-auto pb-20"
    //   />
    //   <SlideUpReveal
    //     className="h-[950px] flex flex-col items-center justify-center"
    //     classNameImg=""
    //     src={datas.formation.comingSoon.bgSrc}
    //     alt={datas.formation.comingSoon.alt}
    //     classNameMain="-ml-9  w-[110%] flex justify-center items-center overflow-visible relative lg:-ml-5"
    //   >
    //     <figure ref={imageRef} className=" w-full h-full">
    //       <Image
    //         src={datas.formation.comingSoon.elementsEparpillés.src}
    //         alt=""
    //         width={1500}
    //         height={1500}
    //         className="size-full"
    //       />
    //     </figure>
    //   </SlideUpReveal>
    // </section>
  );
}

export default ComingSoon;
