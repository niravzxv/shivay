import { AIInfrastructureSection } from "@/components/landing/AIInfrastructureSection";
import { ComparisonSection } from "@/components/landing/ComparisonSection";
import { ContactSection } from "@/components/landing/ContactSection";
import { DedicatedServersSection } from "@/components/landing/DedicatedServersSection";
import { EnterpriseSection } from "@/components/landing/EnterpriseSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { HeroSection } from "@/components/landing/HeroSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { PricingSection } from "@/components/landing/PricingSection";
import { UseCasesSection } from "@/components/landing/UseCasesSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <Header />
      <main>
        <HeroSection />
        <DedicatedServersSection />
        <AIInfrastructureSection />
        <PricingSection />
        <ComparisonSection />
        <UseCasesSection />
        <EnterpriseSection />
        <FeaturesSection />
        <HowItWorksSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
