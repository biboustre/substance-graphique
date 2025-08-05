import { Montserrat } from "next/font/google";
// import localFont from "next/font/local";

export const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "700"], // Ajoute les graisses que tu veux utiliser
  style: ["normal", "italic"], 
  display: "swap",
});



// export const bigNoodle = localFont({
//   src: "fonts/big_noodle_titling.ttf",
//   display: "swap",
//   variable: "--font-bignoodle", // optionnel, pour utiliser en CSS variable
// });