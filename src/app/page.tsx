import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhatIsAISection from "@/components/WhatIsAISection";
import AIToolsSection from "@/components/AIToolsSection";
import UseCasesSection from "@/components/UseCasesSection";
import GettingStartedSection from "@/components/GettingStartedSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <HeroSection />
        <WhatIsAISection />
        <AIToolsSection />
        <UseCasesSection />
        <GettingStartedSection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}
