import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Ruler, BadgeCheck, ArrowUpRight } from 'lucide-react';
import { PageHeader } from '@/components/ui/page-header';
import { Container, Section } from '@/components/ui/container';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Current Offerings',
  description:
    'Explore active Aura Landmark real estate investment opportunities — boutique residences and plotted developments across Kasauli and the Himalayan foothills.',
  alternates: { canonical: '/offerings' }
};

const OFFERINGS = [
  {
    id: 'aura-pine-crest',
    name: 'Aura Pine Crest',
    location: 'Kasauli, Himachal Pradesh',
    type: 'Boutique residences',
    size: '2 – 4 BHK · 1,400 – 2,800 sq ft',
    irr: '20–22%',
    horizon: '4–5 years',
    rera: 'HPRERA Pending',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    summary:
      'A 26-unit boutique residential project on a 2.4-acre forest-edge parcel — 12 minutes from Kasauli Mall Road.'
  },
  {
    id: 'aura-cedar-grove',
    name: 'Aura Cedar Grove',
    location: 'Solan District, HP',
    type: 'Plotted development',
    size: 'Plots from 2,400 sq ft',
    irr: '17–19%',
    horizon: '3 years',
    rera: 'HPRERA Pending',
    image:
      'https://images.unsplash.com/photo-1464146072230-91cabc968266?auto=format&fit=crop&w=1200&q=80',
    summary:
      'Title-clear, gated plotted community with master-planned roads, utilities, and clubhouse amenities.'
  },
  {
    id: 'aura-mistwood',
    name: 'Aura Mistwood',
    location: 'Dharampur, HP',
    type: 'Managed second homes',
    size: '3 BHK villas',
    irr: '18–20%',
    horizon: '5 years',
    rera: 'HPRERA Pending',
    image:
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80',
    summary:
      'Professionally managed villas with revenue-share hospitality programme, designed for NRI and HNI buyers.'
  }
];

export default function OfferingsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Current Offerings"
        title="Live investment opportunities"
        description="Curated, title-clear assets across the Himalayan foothills — each underwritten and co-invested by Aura Landmark partners."
      />

      <Section>
        <Container>
          <div className="space-y-6">
            {OFFERINGS.map((o, i) => (
              <article
                key={o.id}
                className="grid gap-0 overflow-hidden rounded-3xl border border-ink-100 bg-white lg:grid-cols-[1.1fr_1fr]"
              >
                <div className={`relative aspect-[16/10] lg:aspect-auto ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <Image
                    src={o.image}
                    alt={o.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between p-8 sm:p-10">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-sage-600">
                      <span className="h-1.5 w-1.5 rounded-full bg-sage-500" />
                      {o.type}
                    </div>
                    <h2 className="mt-3 font-serif text-3xl text-ink-900 sm:text-4xl">
                      {o.name}
                    </h2>
                    <div className="mt-2 flex items-center gap-2 text-sm text-ink-500">
                      <MapPin className="h-4 w-4" />
                      {o.location}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-ink-500 sm:text-base">
                      {o.summary}
                    </p>

                    <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-4">
                      <Spec label="Target IRR" value={o.irr} />
                      <Spec label="Horizon" value={o.horizon} />
                      <Spec
                        label="Unit size"
                        value={o.size}
                        icon={<Ruler className="h-3.5 w-3.5" />}
                      />
                      <Spec
                        label="Approvals"
                        value={o.rera}
                        icon={<BadgeCheck className="h-3.5 w-3.5" />}
                      />
                    </dl>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Button href={`/contact?offering=${o.id}`} variant="dark" showArrow>
                      Request information
                    </Button>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 text-sm font-medium text-ink-700 hover:text-ink-900"
                    >
                      Schedule a site visit
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-12 text-center text-xs text-ink-400">
            Disclaimer: Investments in real estate are subject to market risks
            and applicable RERA, SEBI, and FEMA regulations. The projections
            above are estimates only; please review the relevant offer document
            and consult your advisor before investing.
          </p>
        </Container>
      </Section>
    </>
  );
}

function Spec({
  label,
  value,
  icon
}: {
  label: string;
  value: string;
  icon?: React.ReactNode;
}) {
  return (
    <div>
      <dt className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-ink-400">
        {icon}
        {label}
      </dt>
      <dd className="mt-1 font-serif text-base text-ink-900">{value}</dd>
    </div>
  );
}
