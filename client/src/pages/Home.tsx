import { DotMatrixBackground } from '@/components/DotMatrixBackground';
import { MatrixRain } from '@/components/MatrixRain';
import { Navigation } from '@/components/Navigation';
import { HeroSection } from '@/components/HeroSection';
import { ServicesSection } from '@/components/ServicesSection';
import { ProductsSection } from '@/components/ProductsSection';
import { AboutSection } from '@/components/AboutSection';
import { PortfolioSection } from '@/components/PortfolioSection';
import { TeamSection } from '@/components/TeamSection';
import { TechStackSection } from '@/components/TechStackSection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { useScrollAnimations } from '@/hooks/use-scroll-animations';

export default function Home() {
  useScrollAnimations();

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <DotMatrixBackground />
      <MatrixRain />
      
      <div className="relative z-10">
        <Navigation />
        <HeroSection />
        <ServicesSection />
        <ProductsSection />
        <AboutSection />
        <PortfolioSection />
        <TeamSection />
        <TechStackSection />
        <TestimonialsSection />
        <ContactSection />
        <Footer />
      </div>
    </div>
  );
}
