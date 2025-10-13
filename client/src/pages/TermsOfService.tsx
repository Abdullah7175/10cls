import { Card } from '@/components/ui/card';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Card className="p-8 md:p-12">
            <div className="mb-8">
              <h1 className="font-mono text-3xl sm:text-4xl font-bold text-foreground mb-4">
                📑 Terms of Service
              </h1>
              <p className="text-sm text-muted-foreground">
                Last Updated: Octuber 10, 2025
              </p>
            </div>

            <div className="space-y-8 text-muted-foreground leading-relaxed">
              <section>
                <p>
                  Welcome to 10cls ("Company," "we," "our," or "us"). By using our website 
                  <a href="https://10cls-corp.com" className="text-primary hover:underline ml-1">
                    www.10cls-corp.com
                  </a> 
                  and related services, you ("User," "you," or "your") agree to these Terms of Service. 
                  Please read carefully. If you do not agree, please do not use our services.
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Acceptance of Terms</h2>
                <p>
                  By accessing or using our website, services, or products, you confirm that you have read, 
                  understood, and agreed to these Terms and our Privacy Policy.
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Eligibility</h2>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>You must be at least 18 years old or the legal age in your jurisdiction.</li>
                  <li>If you use our services on behalf of an organization, you represent that you have the authority to bind that entity.</li>
                </ul>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Services Provided</h2>
                <p>We provide (but are not limited to):</p>
                <ul className="list-disc list-inside space-y-2 ml-4 mt-2">
                  <li>Website and application development</li>
                  <li>Cloud and DevOps solutions</li>
                  <li>Digital marketing and SEO services</li>
                  <li>Graphic design, branding, and creative production</li>
                  <li>Video editing and production</li>
                </ul>
                <p className="mt-4">
                  Each project's scope will be defined in a separate agreement, quotation, or invoice.
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">User Responsibilities</h2>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>You agree to use our services lawfully.</li>
                  <li>You will provide accurate and current information.</li>
                  <li>You are responsible for your account's confidentiality.</li>
                </ul>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Payments & Billing</h2>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Payments must follow the agreed proposal or contract.</li>
                  <li>Late payments may incur penalties.</li>
                  <li>Refunds are handled per project terms.</li>
                  <li>We may suspend services for overdue invoices.</li>
                </ul>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Intellectual Property</h2>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>All work created by us remains our property until full payment.</li>
                  <li>You may not reproduce or redistribute our content without written consent.</li>
                </ul>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Third-Party Services</h2>
                <p>
                  We may use third-party tools (hosting, APIs, etc.). We are not liable for issues caused by these providers.
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Limitation of Liability</h2>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Our services are provided "as is."</li>
                  <li>We are not liable for indirect or incidental damages.</li>
                  <li>Our total liability is limited to the amount you paid for the specific service.</li>
                </ul>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Indemnification</h2>
                <p>
                  You agree to defend and hold harmless 10cls, its employees, and partners from any claims 
                  resulting from your use of our services.
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Termination</h2>
                <p>
                  We may terminate services if you breach these terms. Payment obligations remain after termination.
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Governing Law</h2>
                <p>
                  These Terms are governed by the laws of Pakistan, and disputes will be settled in Karachi courts.
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xl font-semibold text-foreground mb-4">Changes to Terms</h2>
                <p>
                  We may modify these Terms anytime. Updates will appear on this page with a new "Last Updated" date.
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
