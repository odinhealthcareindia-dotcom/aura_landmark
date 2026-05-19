import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui/page-header';
import { Container, Section, EyebrowLabel } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import {
  Building2,
  TrendingUp,
  ShieldCheck,
  Compass,
  LineChart,
  Users
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Investment Strategy',
  description:
    'How Aura Landmark identifies, underwrites, and develops institutional-grade real estate assets in the Himalayan foothills — a disciplined, transparent approach.',
  alternates: { canonical: '/strategy' }
};

const PILLARS = [
  {
    icon: Compass,
    title: 'Location-first sourcing',
    body: 'Every asset begins with the land — micro-markets with infrastructure tailwinds, low supply, and rising leisure demand.'
  },
  {
    icon: ShieldCheck,
    title: 'Title & approvals diligence',
    body: 'Independent legal review, RERA registration, and clear FEMA pathways before any capital is committed.'
  },
  {
    icon: Building2,
    title: 'Disciplined development',
    body: 'Phased construction with credible partners, capped budgets, and milestones tied to investor reporting.'
  },
  {
    icon: TrendingUp,
    title: 'Multiple exit paths',
    body: 'Plotted sale, leaseback, or hospitality-managed inventory — every deal is structured for liquidity optionality.'
  },
  {
    icon: LineChart,
    title: 'Transparent reporting',
    body: 'Quarterly NAV, on-site updates, and a digital investor dashboard that mirrors institutional standards.'
  },
  {
    icon: Users,
    title: 'Co-investment alignment',
    body: 'Aura partners commit personal capital to every deal we open to our investor base.'
  }
];

export default function StrategyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Strategy"
        title="A disciplined approach to Himalayan real estate"
        description="We combine deep local presence with institutional rigour to identify, develop, and operate assets that compound long-term value."
      />

      <Section id="hill-station">
        <Container>
          <div className="mx-auto max-w-3xl">
            <EyebrowLabel>Why hill-station real estate</EyebrowLabel>
            <h2 className="mt-3 font-serif text-3xl leading-tight text-ink-900 sm:text-4xl">
              India&apos;s premium leisure cycle is just beginning
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-500">
              Rising household incomes, the normalisation of remote work, and a
              cultural shift toward experiential ownership have converged to
              create durable demand for hill-station homes. Kasauli, with its
              proximity to Delhi-NCR, year-round climate, and constrained supply
              of developable land, sits at the intersection of every relevant
              tailwind.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((p) => (
              <div
                key={p.title}
                className="group rounded-2xl border border-ink-100 bg-white p-7 transition-shadow hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sage-50 text-sage-600">
                  <p.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-serif text-lg text-ink-900">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="demographics" className="bg-ink-50/60">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <EyebrowLabel>Demographic tailwinds</EyebrowLabel>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-ink-900 sm:text-4xl">
                Five demographic shifts reshaping demand
              </h2>
            </div>
            <ul className="space-y-6">
              {[
                {
                  k: '01',
                  t: 'A rising HNI base',
                  v: 'India&apos;s HNI population is projected to grow ~58% by 2028 — and second-home ownership tracks closely with income brackets above ₹5 Cr in net worth.'
                },
                {
                  k: '02',
                  t: 'Remote-work normalisation',
                  v: 'Hybrid and remote work has unlocked the ability to live in hill-station markets for extended periods, deepening end-user demand.'
                },
                {
                  k: '03',
                  t: 'Infrastructure compounding',
                  v: 'New highways, tunnels, and improved air connectivity have collapsed travel times to Kasauli, Solan, and surrounding markets.'
                },
                {
                  k: '04',
                  t: 'NRI repatriation interest',
                  v: 'Indian diaspora is increasingly looking for tangible, asset-backed exposure to the Indian growth story.'
                },
                {
                  k: '05',
                  t: 'Constrained supply',
                  v: 'Zoning, ecological norms, and topography all constrain new developable land — a structural advantage for early movers.'
                }
              ].map((row) => (
                <li
                  key={row.k}
                  className="flex items-start gap-5 border-b border-ink-100 pb-5 last:border-0"
                >
                  <span className="font-serif text-xl text-gold-500">
                    {row.k}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg text-ink-900">{row.t}</h3>
                    <p
                      className="mt-1 text-sm leading-relaxed text-ink-500"
                      dangerouslySetInnerHTML={{ __html: row.v }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="rounded-3xl bg-ink-900 p-10 text-white sm:p-14">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-serif text-3xl leading-tight sm:text-4xl">
                Ready to see our current offerings?
              </h2>
              <p className="mt-4 text-sm text-white/70 sm:text-base">
                Speak with our team to receive the latest offer document,
                portfolio update, and answers to your due-diligence questions.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button href="/offerings" variant="gold" size="lg" showArrow>
                  View Current Offerings
                </Button>
                <Button
                  href="/contact"
                  variant="outline"
                  size="lg"
                  className="border-white/30 bg-white/0 text-white hover:bg-white/10 hover:border-white/60"
                >
                  Schedule a Call
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
