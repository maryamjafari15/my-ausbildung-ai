import HeroSection from "@/features/marketing/components/sections/hero/HeroSection";
import ProductOverview from "@/features/marketing/components/sections/product-overview/ProductOverview";
import FeaturesSection from "@/features/marketing/components/sections/features-section/FeaturesSection";
import HowItWorksSection from "@/features/marketing/components/sections/how-it-works/HowItWorks";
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
