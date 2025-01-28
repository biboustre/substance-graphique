import React from "react";
import Image from "next/image";
import Link from "next/link";

interface ClickableImageCarouselProps {
  href: string;
  src: string;
  alt: string;
}

const ClickableImageCarousel: React.FC<ClickableImageCarouselProps> = ({ href, src, alt }) => (
  <Link href={href} className=" h-[400px] w-full flex justify-center items-center">
      <Image src={src} alt={alt} width={300} height={300} className="object-cover" />
  </Link>
);

export default ClickableImageCarousel;