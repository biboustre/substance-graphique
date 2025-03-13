import "react-slick";

declare module "react-slick" {
  interface Slider {
    slickGoTo(slideNumber: number, dontAnimate?: boolean): void;
  }
}
