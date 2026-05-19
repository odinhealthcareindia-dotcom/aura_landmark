import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHeader } from '@/components/ui/page-header';
import { Container, Section, EyebrowLabel } from '@/components/ui/container';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Aura Landmark — a Kasauli-based private real estate investment firm acquiring institutional-grade hill-station assets across the Himalayan foothills.',
  alternates: { canonical: '/about' }
};

const VALUES = [
  {
    title: 'Asset-backed integrity',
    body: 'Every investment is anchored to a title-clear, on-the-ground physical asset — no paper-only structures.'
  },
  {
    title: 'Local expertise',
    body: 'Headquartered in Kasauli with deep relationships across Solan, Shimla, and surrounding districts.'
  },
  {
    title: 'Institutional process',
    body: 'Underwriting standards modeled on the discipline of family offices and private equity funds.'
  },
  {
    title: 'Investor alignment',
    body: 'Our partners co-invest in every deal we offer. We win only when our investors do.'
  }
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title="Building India's most trusted hill-station real estate platform"
        description="Aura Landmark was founded with a simple conviction — that the next decade of premium leisure demand in North India deserves a disciplined, transparent, and investor-aligned operating platform."
      />

      <Section>
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src="https://images.unsplash.com/photo-1542310948-fa6f6c91dfbf?auto=format&fit=crop&w=1000&q=80"
                alt="Kasauli landscape"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div>
              <EyebrowLabel>Our Story</EyebrowLabel>
              <h2 className="mt-3 font-serif text-4xl leading-tight text-ink-900 sm:text-5xl">
                Rooted in the hills.
                <br />
                Built for the future.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink-500">
                Aura Landmark began with a single plot in the Industrial Area of
                Kasauli, Himachal Pradesh — and a belief that the region was
                primed for institutional-grade real estate development. Today,
                we acquire and develop premium plotted projects, boutique
                residences, and managed second homes across the Solan district
                and beyond.
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-500">
                Our operating model is straightforward: identify undervalued
                hill-station land, run rigorous title and approvals diligence,
                develop with credible partners, and offer co-investment
                opportunities to a select cohort of Indian families, NRIs, and
                institutions.
              </p>
              <div className="mt-8">
                <Button href="/contact" variant="dark" showArrow>
                  Talk to our team
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-ink-50/60">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <EyebrowLabel>Our Values</EyebrowLabel>
            <h2 className="mt-3 font-serif text-4xl leading-tight text-ink-900 sm:text-5xl">
              The principles that guide our work
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-ink-100 bg-white p-8"
              >
                <h3 className="font-serif text-xl text-ink-900">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
