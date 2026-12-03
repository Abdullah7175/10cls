import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Code2 } from 'lucide-react';
import { SplineBackdrop } from '@/components/SplineBackdrop';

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
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="pointer-events-none absolute inset-0 z-[1] opacity-35" data-hero-spline>
        <SplineBackdrop className="h-full w-full" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/90 to-background z-10" />
      <div
        data-anime-orb
        className="pointer-events-none absolute -top-32 -left-24 h-80 w-80 rounded-full bg-primary/20 blur-3xl"
      />
      <div
        data-anime-orb
        className="pointer-events-none absolute top-24 -right-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl"
      />
      <div
        data-anime-orb
        className="pointer-events-none absolute bottom-10 left-1/3 h-56 w-56 rounded-full bg-primary/10 blur-3xl"
      />
      
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center" data-hero-content>
        <div className="inline-block mb-6 animate-fade-in" data-testid="hero-intro-badge">
          <div className="flex items-center gap-2 px-4 py-2 border border-primary/30 rounded-md bg-primary/5">
            <Code2 className="h-4 w-4 text-primary" />
            <span className="font-mono text-sm text-primary">Innovative IT & Software House</span>
          </div>
        </div>

        <h1 className="font-mono text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
          <span className="text-foreground">{'<10cls/>'}</span>
        </h1>

        <div className="h-20 flex items-center justify-center mb-8" data-testid="hero-typing-line">
          <h2 className="font-mono text-2xl sm:text-3xl lg:text-4xl text-primary inline-block">
            {displayText}
            <span className="animate-blink ml-1">|</span>
          </h2>
        </div>

        <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
          We craft cutting-edge IT and software solutions, from web and mobile applications to AI-powered 
          systems, automation workflows, and comprehensive IT consulting. Transform your vision into reality with our expert team.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4" data-testid="hero-cta-group">
          <Button
            size="lg"
            onClick={() => scrollToSection('contact')}
            className="font-mono group"
            data-testid="button-get-started"
          >
            Get Started
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollToSection('services')}
            className="font-mono"
            data-testid="button-explore-services"
          >
            Explore Services
          </Button>
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {[
            { value: '100+', label: 'Projects Delivered' },
            { value: '50+', label: 'Happy Clients' },
            { value: '15+', label: 'Team Members' },
            { value: '5+', label: 'Years Experience' },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
              data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="font-mono text-3xl sm:text-4xl font-bold text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
    </section>
  );
}
