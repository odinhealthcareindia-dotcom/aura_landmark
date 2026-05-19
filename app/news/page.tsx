import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHeader } from '@/components/ui/page-header';
import { Container, Section } from '@/components/ui/container';

export const metadata: Metadata = {
  title: 'News & Insights',
  description:
    'Market commentary, research notes, and project updates from the Aura Landmark team — insights on Himalayan real estate, NRI investment, and Indian property markets.',
  alternates: { canonical: '/news' }
};

const POSTS = [
  {
    id: 1,
    title: 'Why Kasauli is becoming India\'s premier second-home market',
    date: '15 May 2026',
    category: 'Market Insight',
    image:
      'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1200&q=80',
    excerpt:
      'A look at the demographic, infrastructure, and lifestyle tailwinds reshaping the Solan district hill towns.'
  },
  {
    id: 2,
    title: 'Institutional-grade plotted developments explained',
    date: '02 May 2026',
    category: 'Investment Primer',
    image:
      'https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&w=1200&q=80',
    excerpt:
      'How RERA, title diligence, and master planning combine into asset-backed returns for retail and institutional investors.'
  },
  {
    id: 3,
    title: 'NRI guide: investing in Himachal real estate in 2026',
    date: '20 April 2026',
    category: 'NRI Investing',
    image:
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80',
    excerpt:
      'FEMA, taxation, and repatriation — a practical walkthrough for non-resident Indian investors.'
  },
  {
    id: 4,
    title: 'Inside Aura Pine Crest: design, vision, and value',
    date: '05 April 2026',
    category: 'Project Update',
    image:
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    excerpt:
      'A first look at our flagship boutique residence rising in the Kasauli foothills.'
  },
  {
    id: 5,
    title: 'The economics of managed second-home programmes',
    date: '22 March 2026',
    category: 'Investment Primer',
    image:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    excerpt:
      'How hospitality-managed villas blend lifestyle ownership with passive rental income.'
  },
  {
    id: 6,
    title: 'Q1 2026 portfolio update from the founders',
    date: '10 March 2026',
    category: 'Portfolio',
    image:
      'https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=1200&q=80',
    excerpt:
      'A quarter of disciplined acquisitions, faster approvals, and a growing pipeline of off-market opportunities.'
  }
];

export default function NewsPage() {
  return (
    <>
      <PageHeader
        eyebrow="News & Insights"
        title="Research, commentary & project updates"
        description="A curated stream of writing from the Aura Landmark team — from Indian real estate macros to on-site construction milestones."
      />

      <Section>
        <Container>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {POSTS.map((post) => (
              <Link
                key={post.id}
                href={`/news/${post.id}`}
                className="group flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-ink-700 backdrop-blur">
                    {post.category}
                  </span>
                </div>
                <div className="mt-5 flex-1">
                  <div className="text-xs text-ink-400">{post.date}</div>
                  <h2 className="mt-2 font-serif text-xl leading-snug text-ink-900 group-hover:text-sage-700">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-500">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
