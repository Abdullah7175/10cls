import { AtmosphericBackground } from '@/components/AtmosphericBackground';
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
import { BookingDialog } from '@/components/BookingDialog';
import { useScrollAnimations } from '@/hooks/use-scroll-animations';

export default function Home() {
  useScrollAnimations();

  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <AtmosphericBackground />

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
        <BookingDialog />
      </div>
    </div>
  );
}
