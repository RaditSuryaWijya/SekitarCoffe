import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SEKITAR COFFEE AND CHILL — Ngopi Santai di Taliwang, Sumbawa Barat",
  description:
    "Ingin merasakan nongkrong yang santai dan seru ditambah lagi kopi yang disuguhkan nikmat? Sekitar akan memberikan anda pengalaman itu semua, jadi ayo nongkrong dan ngopi di Sekitar. Ujung KTC, Taliwang.",
  keywords: [
    "Sekitar Coffee and Chill",
    "Coffee Shop Taliwang",
    "Kafe Sumbawa Barat",
    "Tempat Ngopi Ujung KTC",
    "WFC Taliwang",
    "Caffe Latte Taliwang",
  ],
  openGraph: {
    title: "SEKITAR COFFEE AND CHILL",
    description:
      "Nongkrong santai, kopi nikmat, suasana cozy di Ujung KTC, Kec. Taliwang, Sumbawa Barat.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body className="min-h-screen bg-white text-[#1F2421] antialiased selection:bg-[#5F7856]/20 selection:text-[#2F3E2E]">
        {children}
      </body>
    </html>
  );
}

