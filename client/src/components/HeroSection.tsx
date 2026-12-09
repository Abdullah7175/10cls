import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { HeroVisual } from '@/components/HeroVisual';

const capabilityCards = [
  {
    title: 'Web & Mobile Apps',
    tags: ['React · Next.js', 'iOS · Android'],
  },
  {
    title: 'Custom Software',
    tags: ['Laravel · Node', 'Enterprise Systems'],
  },
  {
    title: 'AI / ML & Automation',
    tags: ['Intelligent Systems', 'n8n Workflows'],
  },
  {
    title: 'IT Consulting & R&D',
    tags: ['Strategy', 'Prototyping'],
  },
];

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

  const handleOpenBooking = () => {
    window.dispatchEvent(new CustomEvent('open-booking-modal'));
  };

  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden bg-white">
      <div className="pointer-events-none absolute inset-0 z-0 opacity-45" data-hero-visual>
        <HeroVisual />
        <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.9)_12%,rgba(248,250,252,0.5)_52%,rgba(255,255,255,0.95)_100%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 pb-16 pt-28 md:px-8 lg:pb-20">
        <div data-hero-animate>
          <BrandLogo variant="full" className="h-14 sm:h-16" priority />
        </div>

        <div className="mt-8 max-w-3xl" data-hero-animate data-testid="hero-typing-line">
          <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-[3rem]">
            {displayText}
            <span className="ml-1 inline-block h-[0.9em] w-[3px] animate-blink bg-primary align-[-0.08em]" />
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg font-light">
            We craft customized IT and software products for public institutions and commercial enterprises across Pakistan. From web/mobile systems to SCADA telemetry, paperless eFiling portals, and automated integrations.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3" data-testid="hero-cta-group">
            <button
              onClick={handleOpenBooking}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-4 font-display text-sm font-bold uppercase tracking-[0.14em] text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary/95 hover:scale-[1.02]"
              data-testid="button-get-started"
            >
              Get Started
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="inline-flex items-center gap-2 rounded-xl border border-primary/20 bg-white px-6 py-4 font-display text-sm font-bold uppercase tracking-[0.14em] text-primary transition-all hover:bg-primary/5 hover:scale-[1.02]"
              data-testid="button-explore-services"
            >
              Explore Services
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4" data-hero-animate data-reveal-stagger>
          {capabilityCards.map((card) => (
            <article
              key={card.title}
              className="esspl-card p-6 rounded-xl border border-border bg-card shadow-[0_8px_30px_rgb(0,0,0,0.01)] hover:shadow-md hover:border-primary/20 transition-all duration-300"
              data-reveal-item
            >
              <h3 className="font-display text-base font-bold tracking-tight text-foreground sm:text-lg">
                {card.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {card.tags.map((tag) => (
                  <span key={tag} className="esspl-chip border border-primary/25 bg-primary/5 text-primary text-[10px] font-semibold px-2 py-0.5 rounded-md font-mono">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 border-t border-border pt-8 md:grid-cols-4" data-hero-animate>
          {[
            { value: '15+', label: 'Custom Systems Deployed' },
            { value: '15M+', label: 'Pakistani Citizens Served' },
            { value: '15+', label: 'Expert Architects' },
            { value: '5+', label: 'Years of Growth' },
          ].map((stat) => (
            <div key={stat.label} data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
              <div className="font-display text-2xl font-extrabold text-primary sm:text-3xl">{stat.value}</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
