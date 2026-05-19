import type { Metadata } from 'next';
import { LegalPage } from '@/components/ui/legal-page';
import { siteConfig } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'The terms and conditions governing your use of the Aura Landmark website and services. Please read carefully before using this site.',
  alternates: { canonical: '/terms' }
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="19 May 2026">
      <p>
        These Terms of Service (&quot;Terms&quot;) constitute a legally binding
        agreement between you (&quot;User&quot;, &quot;you&quot;) and{' '}
        <strong>{siteConfig.legalName}</strong> (&quot;Aura Landmark&quot;,
        &quot;we&quot;, &quot;us&quot;, &quot;our&quot;), with its registered
        office at {siteConfig.address.floor}, {siteConfig.address.plot},{' '}
        {siteConfig.address.building}, {siteConfig.address.street},{' '}
        {siteConfig.address.city}, {siteConfig.address.district},{' '}
        {siteConfig.address.state} - {siteConfig.address.pin}, India.
      </p>

      <p>
        By accessing or using <a href={siteConfig.url}>{siteConfig.url}</a>{' '}
        (the &quot;Site&quot;), you agree to be bound by these Terms, our{' '}
        <a href="/privacy">Privacy Policy</a>, and all applicable Indian laws
        and regulations. If you do not agree to these Terms, please do not use
        the Site.
      </p>

      <h2>Our Brands &amp; Trade Names</h2>
      <p>
        <strong>Aura Landmark</strong> operates under multiple customer-facing
        brand and trade names. In particular, <strong>&quot;BioLexa (Aura)&quot;</strong>{' '}
        is a wellness, hospitality and lifestyle division of Aura Landmark and
        is used as a brand / display name on customer-facing channels,
        including but not limited to our official{' '}
        <strong>WhatsApp Business </strong> account, social media pages,
        marketing communications, and managed-residence offerings. References
        in these Terms to &quot;Aura Landmark&quot;, &quot;we&quot;,
        &quot;us&quot;, or &quot;our&quot; therefore include the Biolexa
        division and any communications you receive from us under the Biolexa
        display name. The legal entity behind both names is{' '}
        <strong>{siteConfig.legalName}</strong>, with its registered office at
        the address set out above.
      </p>

      <h2>1. Use of the Site</h2>
      <p>
        The Site is provided for informational and marketing purposes related
        to real estate investment opportunities offered or facilitated by Aura
        Landmark. Nothing on the Site constitutes investment advice, an offer
        to sell, or a solicitation to buy any security, plot, unit, or other
        investment.
      </p>
      <p>
        You agree to use the Site only for lawful purposes and in a manner that
        does not infringe the rights of, restrict, or inhibit anyone else&apos;s
        use of the Site.
      </p>

      <h2>2. Eligibility</h2>
      <p>
        By using the Site, you represent that you are at least 18 years of age
        and competent to enter into a binding contract under the Indian
        Contract Act, 1872. Investment opportunities are open only to investors
        who meet the applicable eligibility, KYC, FEMA, and (where relevant)
        SEBI accredited investor criteria.
      </p>

      <h2>3. Intellectual Property</h2>
      <p>
        All content on the Site — including text, graphics, logos, images,
        designs, software, and the &quot;Aura Landmark&quot; and{' '}
        &quot;BioLexa (Aura)&quot; trade names, brand names and marks — is owned by or
        licensed to Aura Landmark and is protected under the Copyright Act,
        1957 and the Trade Marks Act, 1999. You may not reproduce, modify,
        distribute, or commercially exploit any content without our prior
        written consent.
      </p>

      <h2>4. No Investment Advice</h2>
      <p>
        Information on the Site, including projected returns, market
        commentary, and property descriptions, is provided for general
        information only. It does not constitute investment, tax, legal, or
        financial advice. You should consult independent qualified advisors
        before making any investment decision.
      </p>
      <p>
        Real estate investments are subject to market risk. Past performance
        is not indicative of future returns. Projected IRR figures are
        estimates and not guarantees.
      </p>

      <h2>5. Regulatory Disclosures</h2>
      <p>
        All projects developed by Aura Landmark in Himachal Pradesh are or will
        be registered with the Himachal Pradesh Real Estate Regulatory
        Authority (HPRERA) as required under the Real Estate (Regulation and
        Development) Act, 2016 prior to marketing or sale. Where fund products
        are offered, they will be structured and disclosed in accordance with
        SEBI regulations and FEMA rules applicable to Non-Resident Indians.
      </p>

      <h2>6. Third-Party Links</h2>
      <p>
        The Site may contain links to third-party websites or services that are
        not owned or controlled by Aura Landmark. We are not responsible for
        the content, privacy practices, or terms of any third-party site.
      </p>

      <h2>7. Disclaimer of Warranties</h2>
      <p>
        The Site is provided on an &quot;as is&quot; and &quot;as
        available&quot; basis without warranties of any kind, whether express
        or implied. To the maximum extent permitted by law, Aura Landmark
        disclaims all warranties including, without limitation, those of
        merchantability, fitness for a particular purpose, non-infringement,
        and uninterrupted availability.
      </p>

      <h2>8. Limitation of Liability</h2>
      <p>
        To the maximum extent permitted by applicable law, Aura Landmark, its
        directors, employees, and affiliates shall not be liable for any
        indirect, incidental, special, consequential, or punitive damages
        arising out of or related to your use of (or inability to use) the
        Site.
      </p>

      <h2>9. Indemnification</h2>
      <p>
        You agree to indemnify and hold harmless Aura Landmark and its
        affiliates from any claims, losses, liabilities, or expenses arising
        from your breach of these Terms or your violation of any law or
        third-party right.
      </p>

      <h2>10. Governing Law &amp; Jurisdiction</h2>
      <p>
        These Terms are governed by the laws of India. Any dispute arising out
        of or in connection with these Terms shall be subject to the exclusive
        jurisdiction of the competent courts located in Solan, Himachal
        Pradesh, India.
      </p>

      <h2>11. Changes to These Terms</h2>
      <p>
        We may update these Terms from time to time. The updated version will
        be effective upon publication on the Site, and your continued use of
        the Site after such changes constitutes your acceptance.
      </p>

      <h2>12. Contact</h2>
      <p>
        Questions about these Terms may be sent to{' '}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or to our
        registered office address listed above.
      </p>
    </LegalPage>
  );
}
