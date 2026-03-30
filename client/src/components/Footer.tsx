import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Link, useLocation } from 'wouter';
import { useCookieConsent } from '@/components/CookieConsent';

export function Footer() {
  const { openPreferences } = useCookieConsent();
  const currentYear = new Date().getFullYear();
  const [location] = useLocation();

  const handleNavigation = (href: string) => {
    if (href.startsWith('#')) {
      if (location === '/') {
        // If we're on the home page, scroll to section
        const element = document.getElementById(href.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        // If we're on another page, navigate to home with hash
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
    <footer className="relative border-t border-border bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          <div className="lg:col-span-2">
            <Link href="/">
              <div className="font-mono text-2xl font-bold text-primary mb-4 hover:text-primary/80 transition-colors cursor-pointer">
                {'<10cls/>'}
              </div>
            </Link>
            <p className="text-sm text-muted-foreground mb-6 max-w-sm">
              Building the future with innovative software solutions. Transform your business with cutting-edge technology.
            </p>
            <div className="flex items-center gap-2">
              <Button size="icon" variant="ghost" data-testid="button-footer-github">
                <Github className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" data-testid="button-footer-linkedin">
                <Linkedin className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" data-testid="button-footer-twitter">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" data-testid="button-footer-mail">
                <Mail className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-mono text-sm font-semibold text-foreground mb-4">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    {category === 'Legal' ? (
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                        data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <button
                        onClick={() => handleNavigation(link.href)}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors text-left"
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
                      className="text-sm text-muted-foreground hover:text-primary transition-colors text-left"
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
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground font-mono">
              © {currentYear} 10cls. All rights reserved.
            </p>
            <div className="flex items-center gap-2">
              <Input 
                type="email" 
                placeholder="Subscribe to newsletter" 
                className="w-64 font-mono h-9"
                data-testid="input-newsletter"
              />
              <Button size="sm" className="font-mono" data-testid="button-subscribe">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
    </footer>
  );
}
