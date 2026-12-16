import { BeforeAfterSection } from "./components/BeforeAfterSection";
import { CtaSection } from "./components/CtaSection";
import { FaqSection } from "./components/FaqSection";
import { FeaturesSection } from "./components/FeaturesSection";
import { HeroSection } from "./components/HeroSection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { LandingAnimations } from "./components/LandingAnimations";
import { PrivacySection } from "./components/PrivacySection";

export function LandingPage() {
  return (
    <main>
      <LandingAnimations>
        <HeroSection />
        <BeforeAfterSection />
        <HowItWorksSection />
        <FeaturesSection />
        <PrivacySection />
        <FaqSection />
        <CtaSection />
      </LandingAnimations>
    </main>
  );
}
