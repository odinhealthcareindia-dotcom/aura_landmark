import type { Metadata } from 'next';
import Link from 'next/link';
import { Container, Section } from '@/components/ui/container';
import { PageHeader } from '@/components/ui/page-header';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/lib/utils';
import { CheckCircle2, MessageCircle, Building2, Mail, Phone, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Biolexa — A Division of Aura Landmark',
  description:
    'Biolexa is the wellness, hospitality and lifestyle division of Aura Landmark and the official display name used on our WhatsApp Business account. Both names refer to the same legal entity registered in Kasauli, Himachal Pradesh, India.',
  alternates: { canonical: '/biolexa' },
  openGraph: {
    title: 'Biolexa — A Division of Aura Landmark',
    description:
      'Biolexa is the customer-facing brand and WhatsApp Business display name of Aura Landmark, registered in Kasauli, Himachal Pradesh.',
    url: `${siteConfig.url}/biolexa`,
    type: 'website'
  }
};

export default function BiolexaPage() {
  const biolexaLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Biolexa',
    alternateName: 'Biolexa by Aura Landmark',
    description:
      'Biolexa is the wellness, hospitality and lifestyle division of Aura Landmark. It is the official display name used by Aura Landmark on its WhatsApp Business account and customer-facing channels.',
    url: `${siteConfig.url}/biolexa`,
    parentOrganization: {
      '@type': 'Organization',
      name: siteConfig.legalName,
      url: siteConfig.url,
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${siteConfig.address.floor}, ${siteConfig.address.plot}, ${siteConfig.address.building}, ${siteConfig.address.street}`,
        addressLocality: siteConfig.address.city,
        addressRegion: siteConfig.address.state,
        postalCode: siteConfig.address.pin,
        addressCountry: 'IN'
      }
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${siteConfig.address.floor}, ${siteConfig.address.plot}, ${siteConfig.address.building}, ${siteConfig.address.street}`,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.pin,
      addressCountry: 'IN'
    },
    email: siteConfig.email,
    telephone: siteConfig.phone
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(biolexaLd) }}
      />

      <PageHeader
        eyebrow="Brand · Division"
        title="Biolexa is a division of Aura Landmark"
        description="Biolexa is the official customer-facing brand and WhatsApp Business display name used by Aura Landmark for its wellness, hospitality and lifestyle services."
      />

      <Section>
        <Container className="max-w-4xl">
          <div className="rounded-3xl border border-sage-200 bg-sage-50 p-8 sm:p-12">
            <div className="flex items-start gap-4">
              <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage-600 text-white">
                <CheckCircle2 className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-serif text-2xl text-ink-900 sm:text-3xl">
                  Official brand-to-entity statement
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-700">
                  <strong>Biolexa</strong> is a brand and trade name owned and
                  operated by <strong>{siteConfig.legalName}</strong>, a real
                  estate and lifestyle company with its registered office at:
                </p>
                <p className="mt-4 rounded-lg bg-white p-4 font-mono text-sm text-ink-800">
                  {siteConfig.address.floor}, {siteConfig.address.plot},{' '}
                  {siteConfig.address.building}
                  <br />
                  {siteConfig.address.street}, {siteConfig.address.city}
                  <br />
                  District: {siteConfig.address.district},{' '}
                  {siteConfig.address.state} - {siteConfig.address.pin}
                  <br />
                  {siteConfig.address.country}
                </p>
                <p className="mt-4 text-base leading-relaxed text-ink-700">
                  &quot;BioLexa (Aura)&quot; is used as the display name on our
                  official <strong>WhatsApp Business </strong> account and
                  across customer-facing channels for our wellness,
                  managed-residence, and lifestyle offerings. Both
                  &quot;Aura Landmark&quot; and &quot;BioLexa (Aura)&quot; refer to the
                  same legal entity.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <InfoCard
              icon={<Building2 className="h-5 w-5" />}
              title="Legal entity"
              value={siteConfig.legalName}
              hint="Registered in India"
            />
            <InfoCard
              icon={<MessageCircle className="h-5 w-5" />}
              title="WhatsApp display name"
              value="Biolexa"
              hint="Official WhatsApp Business display"
            />
            <InfoCard
              icon={<Mail className="h-5 w-5" />}
              title="Email"
              value={siteConfig.email}
              href={`mailto:${siteConfig.email}`}
            />
            <InfoCard
              icon={<Phone className="h-5 w-5" />}
              title="Phone"
              value={siteConfig.phone}
              href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
            />
            <InfoCard
              icon={<MapPin className="h-5 w-5" />}
              title="Registered office"
              value={`${siteConfig.address.city}, ${siteConfig.address.state}`}
              hint={`PIN ${siteConfig.address.pin}`}
            />
            <InfoCard
              icon={<Building2 className="h-5 w-5" />}
              title="Relationship"
              value="Biolexa is a division of Aura Landmark"
              hint="Same legal entity, different customer-facing brand"
            />
          </div>

          <div className="mt-10 rounded-2xl border border-ink-100 bg-white p-8">
            <h3 className="font-serif text-xl text-ink-900">
              About Biolexa
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-600 sm:text-base">
              Biolexa is the wellness, hospitality and lifestyle division of
              Aura Landmark. Through Biolexa, we operate managed second-home
              programmes, wellness retreats, concierge services, and curated
              hospitality experiences across the Himalayan foothills,
              complementing the core real-estate development activities of the
              Aura Landmark parent company.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-600 sm:text-base">
              Customers who interact with us on WhatsApp under the
              &quot;BioLexa (Aura)&quot; display name are communicating with the same
              team and the same legal entity that operates auralandmark.in.
              Our <Link href="/privacy">Privacy Policy</Link> and{' '}
              <Link href="/terms">Terms of Service</Link> apply to both brands.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button href="/about" variant="dark" showArrow>
              Learn about Aura Landmark
            </Button>
            <Button href="/contact" variant="outline">
              Contact our team
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}

function InfoCard({
  icon,
  title,
  value,
  hint,
  href
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  hint?: string;
  href?: string;
}) {
  const body = (
    <div className="flex items-start gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage-50 text-sage-600">
        {icon}
      </span>
      <div>
        <div className="text-[11px] font-medium uppercase tracking-wider text-ink-400">
          {title}
        </div>
        <div className="mt-1 font-serif text-base text-ink-900">{value}</div>
        {hint && <div className="mt-0.5 text-xs text-ink-500">{hint}</div>}
      </div>
    </div>
  );
  return (
    <div className="rounded-2xl border border-ink-100 bg-white p-5">
      {href ? <a href={href} className="hover:text-ink-900">{body}</a> : body}
    </div>
  );
}
