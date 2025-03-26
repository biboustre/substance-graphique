import type { Metadata } from "next";
import "./globals.css";
import Header from "./layout/header/Header";
import CursorCircle from "./features/CursorCircle";
import ClientFooter from "./layout/footer/ClientFooter";
import ScrollToTopButton from "./features/ScrollToTopBtn";
import { CursorProvider } from "./contexts/CursorContext";
// import GlobalLoading from "./components/molecules/loading/GlobalLoading";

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
      <body className="behavior- bg-black/90 relative">
        {/* <GlobalLoading> */}
        <CursorProvider>
          <CursorCircle />
          <Header />
          <main className={`overflow-hidden`}>{children}</main>
          <ClientFooter />
          <ScrollToTopButton />
        </CursorProvider>

        {/* </GlobalLoading> */}
      </body>
    </html>
  );
}
