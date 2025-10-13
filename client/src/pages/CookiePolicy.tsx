import { Card } from '@/components/ui/card';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Card className="p-8 md:p-12">
            <div className="mb-8">
              <h1 className="font-mono text-3xl sm:text-4xl font-bold text-foreground mb-4">
                🍪 Cookie Policy
              </h1>
              <p className="text-sm text-muted-foreground">
                Last Updated: Octuber 10, 2025
              </p>
            </div>

            <div className="space-y-8 text-muted-foreground leading-relaxed">
              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">What Are Cookies?</h2>
                <p>
                  Cookies are small text files placed on your device when you visit our website.
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">How We Use Cookies</h2>
                <p>We use cookies to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
                  <li>Remember your preferences</li>
                  <li>Improve site performance</li>
                  <li>Analyze site traffic</li>
                  <li>Personalize your experience</li>
                </ul>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Types of Cookies</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-mono text-lg font-semibold text-foreground mb-2">Essential</h3>
                    <p>Required for basic functionality.</p>
                  </div>
                  <div>
                    <h3 className="font-mono text-lg font-semibold text-foreground mb-2">Analytics</h3>
                    <p>Help us understand usage patterns.</p>
                  </div>
                  <div>
                    <h3 className="font-mono text-lg font-semibold text-foreground mb-2">Functional</h3>
                    <p>Enhance personalization.</p>
                  </div>
                  <div>
                    <h3 className="font-mono text-lg font-semibold text-foreground mb-2">Marketing</h3>
                    <p>Help us deliver relevant ads.</p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Managing Cookies</h2>
                <p>
                  You can disable cookies in your browser settings. Some site functions may be affected.
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Changes to This Policy</h2>
                <p>
                  We may update this Cookie Policy periodically.
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Contact</h2>
                <p>
                  <strong>Email:</strong>{' '}
                  <a href="mailto:hello@10cls-corp.com" className="text-primary hover:underline">
                    hello@10cls-corp.com
                  </a>
                </p>
              </section>
            </div>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
