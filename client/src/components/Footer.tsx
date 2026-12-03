import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Link, useLocation } from 'wouter';
import { useCookieConsent } from '@/components/CookieConsent';
import { BrandLogo } from '@/components/BrandLogo';

export function Footer() {
  const { openPreferences } = useCookieConsent();
  const currentYear = new Date().getFullYear();
  const [location] = useLocation();

  const handleNavigation = (href: string) => {
    if (href.startsWith('#')) {
      if (location === '/') {
        document.getElementById(href.substring(1))?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.location.href = `/${href}`;
      }
    }
  };

  const footerLinks = {
    Company: [
      { label: 'About Us', href: '#about' },
      { label: 'Our Team', href: '#team' },
      { label: 'Careers', href: '#' },
      { label: 'Blog', href: '#' },
    ],
    Services: [
      { label: 'Web Development', href: '#services' },
      { label: 'Mobile Apps', href: '#services' },
      { label: 'AI/ML Solutions', href: '#services' },
      { label: 'Consulting', href: '#services' },
    ],
    Resources: [
      { label: 'Documentation', href: '#' },
      { label: 'API Reference', href: '#' },
      { label: 'Case Studies', href: '#portfolio' },
      { label: 'Support', href: '#contact' },
    ],
    Legal: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Cookie Policy', href: '/cookies' },
      { label: 'GDPR', href: '/gdpr' },
    ],
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#05070a]">
      <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-8">
        <div className="mb-12 grid gap-10 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Link href="/">
              <div className="mb-4 cursor-pointer transition-opacity hover:opacity-90" aria-label="10cls home">
                <BrandLogo variant="full" className="h-14 sm:h-16" />
              </div>
            </Link>
            <p className="mb-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Building the future with innovative software solutions. Transform your business with cutting-edge technology.
            </p>
            <div className="flex items-center gap-3">
              <button data-testid="button-footer-github" className="text-muted-foreground hover:text-primary"><Github className="h-5 w-5" /></button>
              <button data-testid="button-footer-linkedin" className="text-muted-foreground hover:text-primary"><Linkedin className="h-5 w-5" /></button>
              <button data-testid="button-footer-twitter" className="text-muted-foreground hover:text-primary"><Twitter className="h-5 w-5" /></button>
              <button data-testid="button-footer-mail" className="text-muted-foreground hover:text-primary"><Mail className="h-5 w-5" /></button>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-foreground">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    {category === 'Legal' ? (
                      <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary" data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, '-')}`}>
                        {link.label}
                      </Link>
                    ) : (
                      <button
                        onClick={() => handleNavigation(link.href)}
                        className="text-left text-sm text-muted-foreground hover:text-primary"
                        data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        {link.label}
                      </button>
                    )}
                  </li>
                ))}
                {category === 'Legal' ? (
                  <li>
                    <button type="button" onClick={openPreferences} className="text-left text-sm text-muted-foreground hover:text-primary" data-testid="link-footer-cookie-settings">
                      Cookie settings
                    </button>
                  </li>
                ) : null}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              © {currentYear} 10cls. All rights reserved.
            </p>
            <div className="flex items-center gap-2">
              <Input type="email" placeholder="Subscribe to newsletter" className="h-10 w-64 rounded-sm border-white/15 bg-black/20" data-testid="input-newsletter" />
              <button className="btn-heat h-10 rounded-sm px-4 font-display text-xs font-bold uppercase tracking-[0.14em]" data-testid="button-subscribe">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
