import HeroSection from "@/components/landing/sections/HeroSection";
import ProductOverview from "@/components/landing/sections/ProductOverview";
import FeaturesSection from "@/components/landing/sections/FeaturesSection";
import HowItWorksSection from "@/components/landing/sections/howitworksection/HowItWorksSection";

export default function Home() {
  return (
    <main className='flex flex-1 flex-col'>
      <HeroSection />
      <ProductOverview />
      <FeaturesSection />
      <HowItWorksSection />
    </main>
  );
}
