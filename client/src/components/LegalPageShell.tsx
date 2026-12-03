import type { ReactNode } from 'react';
import { Link } from 'wouter';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { AtmosphericBackground } from '@/components/AtmosphericBackground';
import { BrandLogo } from '@/components/BrandLogo';

type LegalPageShellProps = {
  title: string;
  updatedAt: string;
  children: ReactNode;
};

export function LegalPageShell({ title, updatedAt, children }: LegalPageShellProps) {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <AtmosphericBackground />
      <div className="relative z-10">
        <Navigation />
        <main className="pt-24 pb-16">
          <div className="mx-auto max-w-4xl px-5 md:px-8">
            <div className="mb-8 flex items-center gap-3">
              <BrandLogo variant="short" className="h-10" />
              <Link href="/" className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground hover:text-primary">
                Back to home
              </Link>
            </div>

            <article className="border border-white/10 bg-[#070a0f] p-7 sm:p-10">
              <header className="mb-10 border-b border-white/10 pb-8">
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                  {title}
                </h1>
                <p className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  Last updated: {updatedAt}
                </p>
              </header>

              <div className="legal-content space-y-8 text-muted-foreground leading-relaxed">
                {children}
              </div>
            </article>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}
