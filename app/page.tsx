import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Dedicated AI & Compute Infrastructure",
  description:
    "Shivay Infotech provides dedicated AI and compute servers with GPU, CPU, RAM, and storage for production workloads.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Shivay Infotech",
    url: "https://shivayinfotech.org",
    email: "nirav@shivayinfotech.org",
    telephone: "+91 6354010189",
    description:
      "Dedicated AI and compute infrastructure provider offering full server hosting with predictable monthly pricing.",
    areaServed: "India",
  };

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Dedicated AI & Compute Infrastructure",
    provider: {
      "@type": "Organization",
      name: "Shivay Infotech",
    },
    areaServed: "India",
    serviceType: "Dedicated server hosting for AI and backend workloads",
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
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
