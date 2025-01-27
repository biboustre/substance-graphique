// declare module 'react-slick' {
//     import * as React from 'react';
  
//     export interface Settings {
//       dots?: boolean;
//       infinite?: boolean;
//       speed?: number;
//       slidesToShow?: number;
//       slidesToScroll?: number;
//       autoplay?: boolean;
//       autoplaySpeed?: number;
//       arrows?: boolean;
//       [key: string]: any;
//     }
  
//     export class Slider extends React.Component<Settings> {}
//     export default Slider;
//   }
declare module 'react-slick' {
    import * as React from 'react';
  
    export interface Settings {
      dots?: boolean;
      infinite?: boolean;
      speed?: number;
      slidesToShow?: number;
      slidesToScroll?: number;
      autoplay?: boolean;
      autoplaySpeed?: number;
      arrows?: boolean;
      className?: string;
      adaptiveHeight?: boolean;
      variableWidth?: boolean;
      centerMode?: boolean;
      centerPadding?: string;
      fade?: boolean;
      pauseOnHover?: boolean;
      rtl?: boolean;
      swipe?: boolean;
      swipeToSlide?: boolean;
      touchMove?: boolean;
      touchThreshold?: number;
      useCSS?: boolean;
      useTransform?: boolean;
      vertical?: boolean;
      waitForAnimate?: boolean;
      beforeChange?: (currentSlide: number, nextSlide: number) => void;
      afterChange?: (currentSlide: number) => void;
      [key: string]: unknown; // Utilisation de 'unknown' au lieu de 'any'
    }
  
    export class Slider extends React.Component<Settings> {}
    export default Slider;
  }