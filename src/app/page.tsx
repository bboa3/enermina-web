import AcademySection from "@/components/Home/AcademySection";
import AppSection from "@/components/Home/AppSection";
import AreasSection from "@/components/Home/AreasSection";
import ContactSection from "@/components/Home/ContactSection";
import HeroSection from "@/components/Home/HeroSection";
import Layout from "@/components/Layout";
import type { Metadata } from "next";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <Layout>
      <>
        <HeroSection />
        <AreasSection />
        <AcademySection />
        <AppSection />
        <ContactSection />
      </>
    </Layout>
  );
}
