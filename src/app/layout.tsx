import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--fonte", subsets: ["latin"] });

const newsreader = Newsreader({
  variable: "--fonte-titulo",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: "Anderson Luciano - Fotógrafo de casamentos, ensaios e eventos",
  description: "Retratos, casamentos e festas fotografados por Anderson Luciano.",
};

export const viewport: Viewport = { themeColor: "#fbfaf7" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={`${inter.variable} ${newsreader.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
