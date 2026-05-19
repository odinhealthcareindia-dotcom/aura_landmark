import type { Metadata } from 'next';
import { LegalPage } from '@/components/ui/legal-page';
import { siteConfig } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Aura Landmark collects, uses, stores, and protects your personal information — compliant with India\'s Digital Personal Data Protection Act, 2023.',
  alternates: { canonical: '/privacy' }
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="19 May 2026">
      <p>
        <strong>{siteConfig.legalName}</strong> (&quot;Aura Landmark&quot;,
        &quot;we&quot;, &quot;us&quot;, &quot;our&quot;) respects your privacy
        and is committed to protecting your personal data. This Privacy Policy
        explains how we collect, use, disclose, and safeguard your information
        when you visit our website{' '}
        <a href={siteConfig.url}>{siteConfig.url}</a> (the &quot;Site&quot;) or
        otherwise interact with us.
      </p>

      <p>
        Aura Landmark also operates under the brand name{' '}
        <strong>&quot;BioLexa (Aura)&quot;</strong> for its wellness, hospitality and
        lifestyle division. Communications you receive from us — including via
        our official <strong>WhatsApp Business</strong> account, email,
        telephone, social media, or any other customer-facing channel — may be
        sent under the Aura Landmark name, the Biolexa display name, or both.
        Both names refer to the same legal entity,{' '}
        <strong>{siteConfig.legalName}</strong>, and this Privacy Policy
        applies in full to your interactions with either brand.
      </p>

      <p>
        This Policy is published in compliance with the Information Technology
        Act, 2000, the Information Technology (Reasonable Security Practices
        and Procedures and Sensitive Personal Data or Information) Rules, 2011,
        and the Digital Personal Data Protection Act, 2023 (the
        &quot;DPDPA&quot;).
      </p>

      <h2>1. Information We Collect</h2>
      <p>We may collect the following categories of personal information:</p>
      <ul>
        <li>
          <strong>Contact information:</strong> your name, email address, phone
          number, city, and country.
        </li>
        <li>
          <strong>Investor information:</strong> PAN, KYC documents, FATCA
          declarations, NRI status, bank details, and other documents required
          under applicable law for accredited investor onboarding.
        </li>
        <li>
          <strong>Communications:</strong> messages, enquiries, and call
          recordings or transcripts shared with our investor relations team.
        </li>
        <li>
          <strong>Technical information:</strong> IP address, browser type,
          device type, pages visited, and similar data collected via cookies
          and analytics tools.
        </li>
      </ul>

      <h2>2. How We Use Your Information</h2>
      <p>We use your personal information to:</p>
      <ul>
        <li>respond to enquiries and provide requested information;</li>
        <li>onboard you as an investor and conduct KYC, AML, and FEMA checks;</li>
        <li>
          send you offering documents, project updates, and investor reports;
        </li>
        <li>operate, maintain, and improve the Site and our services;</li>
        <li>comply with legal, regulatory, and tax obligations under Indian law;</li>
        <li>detect and prevent fraud or unauthorised activity.</li>
      </ul>

      <h2>3. Legal Basis for Processing</h2>
      <p>
        We process your data on the basis of your consent (as defined under the
        DPDPA), for the performance of a contract with you, and to comply with
        our legal obligations under Indian law.
      </p>

      <h2>4. Sharing &amp; Disclosure</h2>
      <p>We may share your information with:</p>
      <ul>
        <li>
          professional advisors, including auditors, lawyers, tax consultants,
          and chartered accountants;
        </li>
        <li>
          regulators including HPRERA, SEBI, RBI, and tax authorities where
          required by law;
        </li>
        <li>
          service providers (e.g., CRM, email, hosting, analytics) bound by
          confidentiality and data protection obligations;
        </li>
        <li>
          a successor entity in the event of a merger, acquisition, or sale of
          assets.
        </li>
      </ul>
      <p>We do not sell your personal information.</p>

      <h2>5. Cookies &amp; Analytics</h2>
      <p>
        The Site uses cookies and similar technologies for essential
        functionality, analytics, and (where you opt in) marketing. You can
        control cookies through your browser settings. We may use third-party
        analytics tools (such as Google Analytics) which process limited data
        on our behalf.
      </p>

      <h2>6. Data Retention</h2>
      <p>
        We retain personal information for as long as necessary to fulfil the
        purposes outlined in this Policy, to comply with our legal and
        regulatory obligations (including investor record-keeping requirements
        under Indian law), and to resolve disputes.
      </p>

      <h2>7. Your Rights</h2>
      <p>
        Subject to applicable law, including the DPDPA, you have the right to:
      </p>
      <ul>
        <li>access the personal data we hold about you;</li>
        <li>correct or update inaccurate or incomplete data;</li>
        <li>
          erase your personal data, subject to our legal record-keeping
          obligations;
        </li>
        <li>withdraw consent previously given;</li>
        <li>nominate a person to exercise your rights in case of incapacity;</li>
        <li>file a grievance with our Grievance Officer (see below).</li>
      </ul>

      <h2>8. Security</h2>
      <p>
        We implement reasonable technical and organisational measures to
        protect your personal data against unauthorised access, loss, misuse,
        and alteration, in line with the &quot;reasonable security practices
        and procedures&quot; required under Indian law.
      </p>

      <h2>9. International Transfers</h2>
      <p>
        We primarily store and process your data in India. Where data is
        transferred to service providers located outside India, we ensure such
        transfers are made only to jurisdictions notified or permitted under
        applicable Indian law, with adequate contractual safeguards.
      </p>

      <h2>10. Children</h2>
      <p>
        Our services are not directed to children below 18 years of age and we
        do not knowingly collect personal data from minors. If you believe a
        minor has provided us with personal data, please contact us so we may
        remove it.
      </p>

      <h2>11. Grievance Officer</h2>
      <p>
        In accordance with the Information Technology Act, 2000 and the rules
        framed thereunder, and the DPDPA, the contact details of our Grievance
        Officer are:
      </p>
      <p>
        <strong>Grievance Officer</strong>
        <br />
        {siteConfig.legalName}
        <br />
        {siteConfig.address.building}, {siteConfig.address.street},{' '}
        {siteConfig.address.city}, {siteConfig.address.district},{' '}
        {siteConfig.address.state} - {siteConfig.address.pin}, India
        <br />
        Email: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
      </p>

      <h2>12. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. We will indicate
        the last updated date at the top of the page. Your continued use of
        the Site after such changes constitutes your acceptance of the updated
        Policy.
      </p>

      <h2>13. Contact</h2>
      <p>
        If you have any questions or concerns about this Privacy Policy or our
        data practices, please contact us at{' '}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>
    </LegalPage>
  );
}
