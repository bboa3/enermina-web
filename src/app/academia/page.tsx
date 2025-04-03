import DetailsSection from "@/components/Academy/DetailsSection";
import HeroSection from "@/components/Academy/HeroSection";
import Layout from "@/components/Layout";

export default function Academy() {
  return (
    <Layout>
      <div className="w-full h-full flex-col items-center justify-center">
        <HeroSection />
        <DetailsSection />
      </div>
    </Layout>
  );
}
