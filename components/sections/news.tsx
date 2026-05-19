'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Container, Section } from '@/components/ui/container';
import { Button } from '@/components/ui/button';

const POSTS = [
  {
    id: 1,
    title: 'Why Kasauli is becoming India\'s premier second-home market',
    date: '15 May 2026',
    image:
      'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=1200&q=80',
    excerpt:
      'A look at the demographic, infrastructure, and lifestyle tailwinds reshaping the Solan district hill towns.',
    featured: true
  },
  {
    id: 2,
    title: 'Institutional-grade plotted developments explained',
    date: '02 May 2026',
    image:
      'https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&w=800&q=80',
    excerpt:
      'How RERA, title diligence, and master planning combine into asset-backed returns.'
  },
  {
    id: 3,
    title: 'NRI guide: investing in Himachal real estate in 2026',
    date: '20 April 2026',
    image:
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
    excerpt:
      'FEMA, taxation, and repatriation — a practical walkthrough for non-resident investors.'
  },
  {
    id: 4,
    title: 'Inside Aura Pine Crest: design, vision, and value',
    date: '05 April 2026',
    image:
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
    excerpt:
      'A first look at our flagship boutique residence rising in the foothills.'
  }
];

export function News() {
  const [featured, ...rest] = POSTS;

  return (
    <Section>
      <Container>
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-serif text-4xl leading-tight text-ink-900 sm:text-5xl">
            News and Insights
          </h2>
          <Button href="/news" variant="primary" size="md">
            View all
          </Button>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group"
          >
            <Link href={`/news/${featured.id}`} className="block">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-ink-700 backdrop-blur">
                  {featured.date}
                </div>
              </div>
              <h3 className="mt-5 font-serif text-2xl leading-tight text-ink-900 sm:text-3xl">
                {featured.title}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-500 sm:text-base">
                {featured.excerpt}
              </p>
            </Link>
          </motion.article>

          <div className="flex flex-col gap-6">
            {rest.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group"
              >
                <Link
                  href={`/news/${post.id}`}
                  className="grid grid-cols-[120px_1fr] items-start gap-4 sm:grid-cols-[160px_1fr]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="160px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif text-base leading-snug text-ink-900 sm:text-lg">
                      {post.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs text-ink-500 sm:text-sm">
                      {post.excerpt}
                    </p>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
