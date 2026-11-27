import { Navbar } from '@/components/Navbar';
import { BackgroundEffects } from '@/components/BackgroundEffects';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { ProductPortfolio } from '@/components/ProductPortfolio';
import { ExperienceSection } from '@/components/ExperienceSection';
import { TechnologiesSection } from '@/components/TechnologiesSection';
import { AIModelsSection } from '@/components/AIModelsSection';
import { EngineeringApproach } from '@/components/EngineeringApproach';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <>
      <BackgroundEffects />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProductPortfolio />
        <ExperienceSection />
        <TechnologiesSection />
        <AIModelsSection />
        <EngineeringApproach />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
