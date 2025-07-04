import type { Metadata } from "next";
import "./globals.css";
import Header from "./layout/header/Header";
import CursorCircle from "./features/CursorCircle";
import ClientFooter from "./layout/footer/ClientFooter";
import ScrollToTopButton from "./features/ScrollToTopBtn";
import { CursorProvider } from "./contexts/CursorContext";
import PageTransition from "./features/PageTransition";
import GlobalLoading from "./components/molecules/loading/GlobalLoading";
// import { TransitionProvider } from "./contexts/TransitionContext";

// import SmoothScroll from "./features/SmoothScroll";
// import localFont from "next/font/local";

// const bigNoodleTitling = localFont({
//   src: "../public/fonts/big_noodle_titling.ttf",
//   display: "swap",
// });

export const metadata: Metadata = {
  title: "Substance graphique",
  description:
    "Substance graphique est une agence de spécialisée dans la création de desgin graphique, de site internet, référencement naturel et la création de contenu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="h-auto bg-black/95 relative">
        {" "}
        {/* <TransitionProvider> */}
          <GlobalLoading>
            <CursorProvider>
              <Header />
              <PageTransition>
                <main className={`overflow-x-hidden page-transition`}>
                  {/* <CursorCircle />  a tester pour que le curseur soit derriere le textdefilant*/}
                  {children}
                </main>
              </PageTransition>
              <ClientFooter />
              <ScrollToTopButton />
              <CursorCircle />
            </CursorProvider>
          </GlobalLoading>
        {/* </TransitionProvider> */}
      </body>
    </html>
  );
}

// import type { Metadata } from "next";
// import "./globals.css";
// import Header from "./layout/header/Header";
// import CursorCircle from "./features/CursorCircle";
// import ClientFooter from "./layout/footer/ClientFooter";
// import ScrollToTopButton from "./features/ScrollToTopBtn";
// import { CursorProvider } from "./contexts/CursorContext";
// import PageTransition from "./features/PageTransition";
// import SmoothScrollWrapper from "./features/SmoothScrollWrapper";

// export const metadata: Metadata = {
//   title: "Substance graphique",
//   description:
//     "Substance graphique est une agence de spécialisée dans la création de desgin graphique, de site internet, référencement naturel et la création de contenu.",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="fr">
//       <body className="h-auto bg-black relative">
//         <CursorProvider>
//           <Header />
//           <PageTransition>
//             <SmoothScrollWrapper>
//               <main className={`overflow-x-hidden page-transition`}>
//                 {children}
//               </main>
//             </SmoothScrollWrapper>
//           </PageTransition>
//           <ClientFooter />
//           <ScrollToTopButton />
//           <CursorCircle />
//         </CursorProvider>
//       </body>
//     </html>
//   );
// }
