import DetailsSection from "@/components/Academy/DetailsSection";
import HeroSection from "@/components/Academy/HeroSection";
import Layout from "@/components/Layout";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Academia do Conteúdo Local",
  description: "Visão, missão e objectivos da Academia do Conteúdo Local em Moçambique: livros, exames e formação.",
  alternates: { canonical: "/academia/" },
};

export default function Academy() {
  return (
    <Layout overHero>
      <>
        <h1 className="sr-only">Academia do Conteúdo Local</h1>
        <HeroSection />
        <DetailsSection />
      </>
    </Layout>
  );
}
