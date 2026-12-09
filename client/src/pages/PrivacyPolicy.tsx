import { LegalPageShell } from '@/components/LegalPageShell';

export default function PrivacyPolicy() {
  return (
    <LegalPageShell title="Privacy Policy" updatedAt="October 10, 2025">
      <section>
        <p>
          At 10cls, your privacy is our priority. This policy explains how we collect, use, and protect your information.
        </p>
      </section>

      <section>
        <h2>Information We Collect</h2>
        <ul>
          <li><strong>Personal Information:</strong> Name, email, phone, billing details.</li>
          <li><strong>Technical Data:</strong> IP address, browser type, cookies, analytics.</li>
          <li><strong>Usage Data:</strong> Pages visited and interactions.</li>
          <li><strong>Client Project Data:</strong> Files or content you provide.</li>
        </ul>
      </section>

      <section>
        <h2>How We Use It</h2>
        <ul>
          <li>To deliver and improve our services.</li>
          <li>To respond to inquiries and manage accounts.</li>
          <li>To send updates or marketing material (with your consent).</li>
          <li>To ensure compliance and security.</li>
        </ul>
      </section>

      <section>
        <h2>Sharing Data</h2>
        <p>We do not sell your data. We may share limited information with:</p>
        <ul>
          <li>Trusted service providers (e.g., payment processors, cloud storage).</li>
          <li>Authorities if required by law.</li>
        </ul>
      </section>

      <section>
        <h2>Data Security</h2>
        <p>
          We use encryption, secure servers, and access controls. No system is 100% secure, but we minimize risks.
        </p>
      </section>

      <section>
        <h2>Cookies</h2>
        <p>
          We use cookies to enhance your experience. You may disable them in browser settings or manage preferences via Cookie settings.
        </p>
      </section>

      <section>
        <h2>Your Rights</h2>
        <p>
          You can request access, correction, or deletion of your data at any time by contacting us at{' '}
          <a href="mailto:hello@10cls-corp.com">hello@10cls-corp.com</a>.
        </p>
      </section>

      <section>
        <h2>Retention</h2>
        <p>We retain data as needed for business and legal obligations.</p>
      </section>

      <section>
        <h2>International Use</h2>
        <p>Data may be processed in other countries with different privacy laws.</p>
      </section>

      <section>
        <h2>Children</h2>
        <p>We do not knowingly collect data from children under 13.</p>
      </section>

      <section>
        <h2>Updates</h2>
        <p>We may update this policy occasionally; check this page for the latest version.</p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          <strong>Email:</strong>{' '}
          <a href="mailto:hello@10cls-corp.com">hello@10cls-corp.com</a>
        </p>
        <p>
          <strong>Address:</strong> Office # 201-205, KAVISH Crown Plaza, Main Shah re Faisal, Near BALOCH Fly Over, Karachi, Pakistan
        </p>
      </section>
    </LegalPageShell>
  );
}
