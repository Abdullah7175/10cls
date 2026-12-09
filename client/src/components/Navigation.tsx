import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useLocation, Link } from 'wouter';
import { BrandLogo } from '@/components/BrandLogo';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 18);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  const handleNavigation = (id: string) => {
    if (location === '/') scrollToSection(id);
    else window.location.href = `/#${id}`;
  };

  const openBooking = () => {
    window.dispatchEvent(new CustomEvent('open-booking-modal'));
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { label: 'Services', id: 'services' },
    { label: 'Products', id: 'products' },
    { label: 'Portfolio', id: 'portfolio' },
    { label: 'Team', id: 'team' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'border-b border-border bg-white/90 backdrop-blur-xl shadow-sm' : 'bg-transparent'
      }`}
    >
      <div
        data-scroll-progress
        className="absolute left-0 top-0 h-[2px] w-full origin-left scale-x-0 bg-primary"
      />

      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 md:px-8">
        <Link href="/">
          <button
            className="flex items-center transition-opacity hover:opacity-90"
            data-testid="link-home"
            aria-label="10cls home"
          >
            <BrandLogo variant="short" className="h-9 sm:h-10" priority />
          </button>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavigation(item.id)}
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary"
              data-testid={`link-${item.id}`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={openBooking}
            className="rounded-lg bg-primary px-4 py-2 font-display text-xs font-bold uppercase tracking-[0.14em] text-primary-foreground shadow-md shadow-primary/10 hover:bg-primary/95 hover:shadow-lg transition-all"
            data-testid="link-nav-cta"
          >
            Start a project
          </button>
        </div>

        <button
          className="text-foreground md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          data-testid="button-menu-toggle"
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="border-b border-border bg-white/95 backdrop-blur-xl shadow-xl px-5 py-4 md:hidden" data-testid="mobile-menu">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.id)}
                className="text-left font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground hover:text-primary"
                data-testid={`mobile-link-${item.id}`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={openBooking}
              className="w-full text-center rounded-lg bg-primary py-2.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-primary-foreground"
            >
              Start a project
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
