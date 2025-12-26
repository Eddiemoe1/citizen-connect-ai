import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { CitizenSection } from "@/components/CitizenSection";
import { LeaderDashboard } from "@/components/LeaderDashboard";
import { AccessibilitySection } from "@/components/AccessibilitySection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <CitizenSection />
        <LeaderDashboard />
        <AccessibilitySection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
