import { Card } from '@/components/ui/card';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';

export default function GDPRCompliance() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Card className="p-8 md:p-12">
            <div className="mb-8">
              <h1 className="font-mono text-3xl sm:text-4xl font-bold text-foreground mb-4">
                🌍 GDPR Compliance
              </h1>
              <p className="text-sm text-muted-foreground">
                Last Updated: Octuber 10, 2025
              </p>
            </div>

            <div className="space-y-8 text-muted-foreground leading-relaxed">
              <section>
                <p>
                  10cls is committed to protecting personal data under GDPR standards.
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Data Controller</h2>
                <p>
                  10cls is the data controller responsible for processing your data.
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Legal Basis</h2>
                <p>We process personal data based on:</p>
                <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
                  <li>Contractual necessity</li>
                  <li>Legitimate interest</li>
                  <li>Legal obligations</li>
                  <li>Consent</li>
                </ul>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Data Subject Rights</h2>
                <p>You have the right to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
                  <li>Access your data</li>
                  <li>Correct inaccuracies</li>
                  <li>Request deletion ("Right to be Forgotten")</li>
                  <li>Withdraw consent</li>
                  <li>Request data portability</li>
                </ul>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Data Security</h2>
                <p>
                  We implement strong safeguards to protect personal data from unauthorized access or misuse.
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">International Transfers</h2>
                <p>
                  Data may be processed on servers outside the EU but with adequate protections in place.
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Data Breach Notification</h2>
                <p>
                  In case of a data breach, affected individuals will be notified per GDPR timelines.
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Contact</h2>
                <p>For GDPR inquiries, contact us at:</p>
                <div className="mt-4">
                  <p>
                    <strong>📧 Email:</strong>{' '}
                    <a href="mailto:hello@10cls-corp.com" className="text-primary hover:underline">
                      hello@10cls-corp.com
                    </a>
                  </p>
                  <p className="mt-2">
                    <strong>📍 Address:</strong> Karachi, Pakistan
                  </p>
                </div>
              </section>
            </div>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
