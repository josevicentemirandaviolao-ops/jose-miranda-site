import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { AvisoCookies } from "@/components/cookies";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://arpejos.josemirandaviolao.com.br"),
  title: "Arpejos e Escalas 6 e 7 Cordas | José Miranda",
  description:
    "Mapeie os arpejos, escalas e cromatismos do violão brasileiro. Método do professor José Miranda, formado no Conservatório de Tatuí/SP.",
  openGraph: {
    title: "Arpejos e Escalas 6 e 7 Cordas | José Miranda",
    description:
      "Aprenda a linguagem do violão 7 cordas e toque com maestria em qualquer roda. +500 alunos. Garantia de 15 dias.",
    type: "website",
    locale: "pt_BR",
    siteName: "José Miranda",
    images: [
      {
        url: "/images/og-arpejos.jpg",
        width: 1200,
        height: 630,
        alt: "Arpejos e Escalas 6 e 7 Cordas | José Miranda",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arpejos e Escalas 6 e 7 Cordas | José Miranda",
    description:
      "Aprenda a linguagem do violão 7 cordas e toque com maestria em qualquer roda. +500 alunos. Garantia de 15 dias.",
    images: ["/images/og-arpejos.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        {children}
        <AvisoCookies />
      </body>
    </html>
  );
}
