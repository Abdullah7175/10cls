import { Card } from '@/components/ui/card';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Card className="p-8 md:p-12">
            <div className="mb-8">
              <h1 className="font-mono text-3xl sm:text-4xl font-bold text-foreground mb-4">
                🔐 Privacy Policy
              </h1>
              <p className="text-sm text-muted-foreground">
                Last Updated: Octuber 10, 2025
              </p>
            </div>

            <div className="space-y-8 text-muted-foreground leading-relaxed">
              <section>
                <p>
                  At 10cls, your privacy is our priority. This policy explains how we collect, use, and protect your information.
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Information We Collect</h2>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Personal Information:</strong> Name, email, phone, billing details.</li>
                  <li><strong>Technical Data:</strong> IP address, browser type, cookies, analytics.</li>
                  <li><strong>Usage Data:</strong> Pages visited and interactions.</li>
                  <li><strong>Client Project Data:</strong> Files or content you provide.</li>
                </ul>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">How We Use It</h2>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>To deliver and improve our services.</li>
                  <li>To respond to inquiries and manage accounts.</li>
                  <li>To send updates or marketing material (with your consent).</li>
                  <li>To ensure compliance and security.</li>
                </ul>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Sharing Data</h2>
                <p>We do not sell your data. We may share limited information with:</p>
                <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
                  <li>Trusted service providers (e.g., payment processors, cloud storage).</li>
                  <li>Authorities if required by law.</li>
                </ul>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Data Security</h2>
                <p>
                  We use encryption, secure servers, and access controls. No system is 100% secure, but we minimize risks.
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Cookies</h2>
                <p>
                  We use cookies to enhance your experience. You may disable them in browser settings.
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Your Rights</h2>
                <p>
                  You can request access, correction, or deletion of your data at any time by contacting us at{' '}
                  <a href="mailto:hello@10cls-corp.com" className="text-primary hover:underline">
                    hello@10cls-corp.com
                  </a>.
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Retention</h2>
                <p>
                  We retain data as needed for business and legal obligations.
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">International Use</h2>
                <p>
                  Data may be processed in other countries with different privacy laws.
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Children</h2>
                <p>
                  We do not knowingly collect data from children under 13.
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Updates</h2>
                <p>
                  We may update this policy occasionally; check this page for the latest version.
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
                <p>
                  <strong>Address:</strong> Karachi, Pakistan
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
