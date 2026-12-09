import { LegalPageShell } from '@/components/LegalPageShell';

export default function GDPRCompliance() {
  return (
    <LegalPageShell title="GDPR Compliance" updatedAt="October 10, 2025">
      <section>
        <p>
          10cls is committed to protecting personal data under GDPR standards.
        </p>
      </section>

      <section>
        <h2>Data Controller</h2>
        <p>
          10cls is the data controller responsible for processing your data.
        </p>
      </section>

      <section>
        <h2>Legal Basis</h2>
        <p>We process personal data based on:</p>
        <ul>
          <li>Contractual necessity</li>
          <li>Legitimate interest</li>
          <li>Legal obligations</li>
          <li>Consent</li>
        </ul>
      </section>

      <section>
        <h2>Data Subject Rights</h2>
        <p>You have the right to:</p>
        <ul>
          <li>Access your data</li>
          <li>Correct inaccuracies</li>
          <li>Request deletion ("Right to be Forgotten")</li>
          <li>Withdraw consent</li>
          <li>Request data portability</li>
        </ul>
      </section>

      <section>
        <h2>Data Security</h2>
        <p>
          We implement strong safeguards to protect personal data from unauthorized access or misuse.
        </p>
      </section>

      <section>
        <h2>International Transfers</h2>
        <p>
          Data may be processed on servers outside the EU but with adequate protections in place.
        </p>
      </section>

      <section>
        <h2>Data Breach Notification</h2>
        <p>
          In case of a data breach, affected individuals will be notified per GDPR timelines.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>For GDPR inquiries, contact us at:</p>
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
