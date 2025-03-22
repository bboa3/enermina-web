import "@/styles/globals.css";
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Script from "next/script";

const poppinsSans = Poppins({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins-sans',
});

export const metadata: Metadata = {
  title: "Enermina - Local Content Developers",
  description: "Todo Moçambique na mão: documentos, profissionais, empresas e eventos locais. Enermina é para todo o Conteúdo Local e Global Conectando Moçambique.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <body
        className={`${poppinsSans.variable} antialiased`}
      >
        {children}
        <Script src="https://cdn.jsdelivr.net/npm/flowbite@3.1.2/dist/flowbite.min.js" strategy="beforeInteractive" />
      </body>
    </html>
  );
}
