import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Container, Section } from '@/components/ui/container';

export const metadata: Metadata = {
  title: 'Article',
  description:
    'In-depth perspective from the Aura Landmark research and operations team.'
};

export default function ArticlePage({ params }: { params: { id: string } }) {
  return (
    <Section>
      <Container className="max-w-3xl">
        <Link
          href="/news"
          className="inline-flex items-center gap-2 text-sm text-ink-500 hover:text-ink-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all insights
        </Link>

        <div className="mt-6 text-xs font-medium uppercase tracking-[0.2em] text-sage-600">
          Market Insight · 15 May 2026
        </div>
        <h1 className="mt-3 font-serif text-4xl leading-tight text-ink-900 sm:text-5xl">
          Why Kasauli is becoming India&apos;s premier second-home market
        </h1>

        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl">
          <Image
            src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1600&q=80"
            alt="Kasauli landscape"
            fill
            sizes="(max-width: 1024px) 100vw, 720px"
            className="object-cover"
          />
        </div>

        <article className="prose prose-lg mt-10 max-w-none text-ink-700">
          <p>
            For decades, Kasauli has been a quiet hill cantonment — a town
            celebrated more for its sanatoriums, colonial-era churches, and
            the slow drift of pine-scented mist than for its real estate. That
            is beginning to change. As of 2026, Kasauli sits at the
            intersection of three structural shifts that very few other Indian
            hill markets can claim.
          </p>
          <h2>Proximity that finally feels close</h2>
          <p>
            The completion of the Kiratpur-Manali highway upgrades, paired with
            the expansion of Chandigarh airport&apos;s international terminal,
            has materially shrunk the effective travel time from Delhi-NCR to
            Kasauli. A weekend visit no longer requires an overnight calculus —
            it is a Friday-evening drive.
          </p>
          <h2>Supply that cannot scale</h2>
          <p>
            Kasauli sits within an ecologically sensitive zone, with tight
            zoning norms, topographical constraints, and a cultural commitment
            to preserving its character. These constraints are precisely what
            make institutional plotted developments and boutique residences
            valuable: scarcity is structural, not cyclical.
          </p>
          <h2>Buyer demand that is broadening</h2>
          <p>
            The pool of buyers has expanded beyond defence retirees and
            multi-generational families to include first-time HNI second-home
            buyers, NRIs from London and the Bay Area, and a new cohort of
            remote professionals seeking to anchor part of their year in the
            hills.
          </p>
          <p>
            Aura Landmark&apos;s underwriting starts from this thesis — but it
            is grounded in a discipline that treats each transaction
            individually. Read more about our approach on the{' '}
            <Link href="/strategy">strategy page</Link>, or get in touch to
            review current opportunities.
          </p>
        </article>
      </Container>
    </Section>
  );
}
