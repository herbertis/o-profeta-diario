import type { Metadata, Viewport } from "next";
import {
  Cinzel,
  EB_Garamond,
  Inter,
  Playfair_Display,
  Playfair_Display_SC,
  UnifrakturMaguntia,
} from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const playfairSC = Playfair_Display_SC({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-playfair-sc",
  display: "swap",
});

const garamond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-garamond",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700", "900"],
  variable: "--font-cinzel",
  display: "swap",
});

const gothic = UnifrakturMaguntia({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-gothic",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "O Profeta Diário — A Voz Oficial do Mundo Bruxo",
  description:
    "Edição digital encantada de O Profeta Diário: notícias mágicas em tempo real, fotografias em movimento, entrega por Correio Coruja e redação completa.",
  openGraph: {
    title: "O Profeta Diário — A Voz Oficial do Mundo Bruxo",
    description:
      "Notícias do mundo bruxo com fotografias encantadas, edições exclusivas e entrega pelo Correio Coruja.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1a140f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${playfair.variable} ${playfairSC.variable} ${garamond.variable} ${cinzel.variable} ${gothic.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-amber-800/30 selection:text-inherit">
        {children}
      </body>
    </html>
  );
}
