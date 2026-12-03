import { LegalPageShell } from '@/components/LegalPageShell';

export default function CookiePolicy() {
  return (
    <LegalPageShell title="Cookie Policy" updatedAt="October 10, 2025">
      <section>
        <h2>What Are Cookies?</h2>
        <p>
          Cookies are small text files placed on your device when you visit our website.
        </p>
      </section>

      <section>
        <h2>How We Use Cookies</h2>
        <p>We use cookies to:</p>
        <ul>
          <li>Remember your preferences</li>
          <li>Improve site performance</li>
          <li>Analyze site traffic</li>
          <li>Personalize your experience</li>
        </ul>
      </section>

      <section>
        <h2>Types of Cookies</h2>
        <div className="space-y-4">
          <div>
            <h3>Essential</h3>
            <p>Required for basic functionality.</p>
          </div>
          <div>
            <h3>Analytics</h3>
            <p>Help us understand usage patterns.</p>
          </div>
          <div>
            <h3>Functional</h3>
            <p>Enhance personalization.</p>
          </div>
          <div>
            <h3>Marketing</h3>
            <p>Help us deliver relevant ads.</p>
          </div>
        </div>
      </section>

      <section>
        <h2>Managing Cookies</h2>
        <p>
          You can disable cookies in your browser settings, or use Cookie settings on this website to manage analytics preferences.
          Some site functions may be affected if cookies are disabled.
        </p>
      </section>

      <section>
        <h2>Changes to This Policy</h2>
        <p>We may update this Cookie Policy periodically.</p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          <strong>Email:</strong>{' '}
          <a href="mailto:hello@10cls-corp.com">hello@10cls-corp.com</a>
        </p>
      </section>
    </LegalPageShell>
  );
}
