import HeroSection from "@/components/Home/HeroSection";
import Layout from "@/components/Layout";

export default function Home() {
  return (
    <Layout>
      <div className="w-full h-full flex-col items-center justify-center">
        <HeroSection />
      </div>
    </Layout>
  );
}
