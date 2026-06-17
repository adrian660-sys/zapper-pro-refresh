import type { Metadata } from "next";
import { Literata, Source_Sans_3 } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getNavigation } from "@/lib/content";
import "./globals.css";

const literata = Literata({
  subsets: ["latin", "latin-ext"],
  variable: "--font-literata",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin", "latin-ext"],
  variable: "--font-source-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Zapper-Pro — Frekvenčna terapija",
    template: "%s | Zapper-Pro",
  },
  description:
    "Informacije o Zapperju-Pro, frekvenčni terapiji in celostnem pristopu k zdravju.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const navigation = getNavigation();

  return (
    <html lang="sl">
      <body className={`${literata.variable} ${sourceSans.variable}`}>
        <Header navigation={navigation} />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
