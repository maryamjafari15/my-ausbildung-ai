import HeroSection from "@/features/marketing/components/sections/hero/HeroSection";
import ProductOverview from "@/features/marketing/components/sections/product-overview/ProductOverview";
import FeaturesSection from "@/features/marketing/components/sections/features-section/FeaturesSection";
import HowItWorksSection from "@/features/marketing/components/sections/how-it-works/HowItWorks";
import AIAssistant from "@/features/marketing/components/sections/ai-assistant/AIAssistant";
import FinalCTA from "@/features/marketing/components/sections/final-cta/FinalCTA";
export default function Home() {
  return (
    <main className='flex flex-1 flex-col'>
      <HeroSection />
      <ProductOverview />
      <FeaturesSection />
      <HowItWorksSection />
      <AIAssistant />
      <FinalCTA />
    </main>
  );
}
