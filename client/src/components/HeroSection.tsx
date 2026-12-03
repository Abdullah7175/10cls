import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { HeroVisual } from '@/components/HeroVisual';
import { BrandLogo } from '@/components/BrandLogo';

export function HeroSection() {
  const [displayText, setDisplayText] = useState('');
  const fullText = 'IT & Software Solutions That Scale';

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 55);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-0 opacity-70" data-hero-visual>
        <HeroVisual />
        <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(5,7,10,0.92)_18%,rgba(5,7,10,0.55)_55%,rgba(5,7,10,0.88)_100%)]" />
      </div>

      <div className="relative z-10 mx-auto grid min-h-[100svh] max-w-[1400px] grid-cols-1 items-end gap-10 px-5 pb-16 pt-28 md:grid-cols-[1.2fr_0.8fr] md:px-8 lg:pb-20">
        <div className="max-w-4xl">
          <h1 className="mt-2" data-hero-animate>
            <BrandLogo
              variant="full"
              className="h-[clamp(4.5rem,14vw,9rem)] w-auto max-w-full"
              imgClassName="max-h-full"
              priority
            />
            <span className="sr-only">10cls</span>
          </h1>

          <div className="mt-8 max-w-xl" data-hero-animate data-testid="hero-typing-line">
            <h2 className="font-display text-2xl font-semibold leading-tight text-foreground sm:text-3xl md:text-4xl">
              {displayText}
              <span className="ml-1 inline-block h-[0.9em] w-[3px] animate-blink bg-accent align-[-0.05em]" />
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              We craft cutting-edge IT and software solutions, from web and mobile applications to AI-powered
              systems, automation workflows, and comprehensive IT consulting. Transform your vision into reality with our expert team.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3" data-hero-animate data-testid="hero-cta-group">
            <button
              onClick={() => scrollToSection('contact')}
              className="btn-heat inline-flex items-center gap-2 rounded-sm px-6 py-3.5 font-display text-sm font-bold uppercase tracking-[0.14em]"
              data-testid="button-get-started"
            >
              Get Started
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="inline-flex items-center gap-2 rounded-sm border border-primary/40 bg-transparent px-6 py-3.5 font-display text-sm font-bold uppercase tracking-[0.14em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              data-testid="button-explore-services"
            >
              Explore Services
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10 md:mb-4" data-hero-animate>
          {[
            { value: '100+', label: 'Projects Delivered' },
            { value: '50+', label: 'Happy Clients' },
            { value: '15+', label: 'Team Members' },
            { value: '5+', label: 'Years Experience' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-[#070a0f] p-5 sm:p-6"
              data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="font-display text-3xl font-extrabold text-primary sm:text-4xl">{stat.value}</div>
              <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />
    </section>
  );
}
