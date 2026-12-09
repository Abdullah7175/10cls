import { Mail } from 'lucide-react';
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
      { label: 'Products', href: '#products' },
      { label: 'Contact', href: '#contact' },
    ],
    Services: [
      { label: 'Web Development', href: '#services' },
      { label: 'Mobile Apps', href: '#services' },
      { label: 'AI/ML Solutions', href: '#services' },
      { label: 'Consulting', href: '#services' },
    ],
    Resources: [
      { label: 'Case Studies', href: '#portfolio' },
      { label: 'Tech Stack', href: '#tech-stack' },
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
    <footer className="relative border-t border-border bg-slate-50">
      <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-8">
        <div className="mb-12 grid gap-10 md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Link href="/">
              <div className="mb-4 cursor-pointer transition-opacity hover:opacity-90" aria-label="10cls home">
                <BrandLogo variant="full" className="h-14 sm:h-16" />
              </div>
            </Link>
            <p className="mb-6 max-w-sm text-sm leading-relaxed text-muted-foreground font-light">
              Building customized enterprise software architectures and digital transformation systems for public and private organizations.
            </p>
            <a
              href="mailto:info@10cls-corp.com"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary font-semibold"
              data-testid="button-footer-mail"
            >
              <Mail className="h-4 w-4" />
              info@10cls-corp.com
            </a>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-foreground font-bold">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    {category === 'Legal' ? (
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors font-light"
                        data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <button
                        onClick={() => handleNavigation(link.href)}
                        className="text-left text-sm text-muted-foreground hover:text-primary transition-colors font-light"
                        data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        {link.label}
                      </button>
                    )}
                  </li>
                ))}
                {category === 'Legal' ? (
                  <li>
                    <button
                      type="button"
                      onClick={openPreferences}
                      className="text-left text-sm text-muted-foreground hover:text-primary transition-colors font-light"
                      data-testid="link-footer-cookie-settings"
                    >
                      Cookie settings
                    </button>
                  </li>
                ) : null}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground font-medium">
              © {currentYear} 10cls. All rights reserved.
            </p>
            <form
              className="flex items-center gap-2"
              onSubmit={(e) => {
                e.preventDefault();
              }}
            >
              <Input
                type="email"
                placeholder="Subscribe to newsletter"
                className="h-10 w-64 rounded-xl border border-border bg-white text-foreground"
                data-testid="input-newsletter"
                aria-label="Newsletter email"
              />
              <button
                type="submit"
                className="h-10 rounded-xl bg-primary px-4 font-display text-xs font-bold uppercase tracking-[0.14em] text-primary-foreground hover:bg-primary/95 transition-all shadow-sm shadow-primary/10"
                data-testid="button-subscribe"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </footer>
  );
}
