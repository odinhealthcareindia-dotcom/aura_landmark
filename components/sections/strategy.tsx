'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Container, Section, EyebrowLabel } from '@/components/ui/container';

const CARDS = [
  {
    title: 'Why Hill-Station Real Estate?',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
    href: '/strategy#hill-station'
  },
  {
    title: 'Driven by Demographic Trends',
    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80',
    href: '/strategy#demographics'
  }
];

export function Strategy() {
  return (
    <Section className="bg-gradient-to-b from-background to-ink-50/40">
      <Container>
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <EyebrowLabel>Our Approach</EyebrowLabel>
            <h2 className="mt-3 font-serif text-5xl leading-[0.95] text-ink-900 sm:text-6xl lg:text-7xl">
              Strategy
            </h2>
          </div>
          <p className="text-base leading-relaxed text-ink-500 sm:text-lg">
            The Aura Landmark partners have a combined track record of real
            estate transactions exceeding ₹500 Cr. Leveraging on-ground
            insight, a rigorous approach to asset selection, and decades of
            local presence, we identify high-potential investments designed
            to deliver above-market returns.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl"
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-ink-900/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white">
                <h3 className="font-serif text-2xl leading-tight sm:text-3xl">
                  {card.title}
                </h3>
                <Link
                  href={card.href}
                  aria-label={card.title}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-ink-800 transition-transform group-hover:scale-110"
                >
                  <ArrowUpRight className="h-5 w-5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mt-5 grid items-stretch gap-5 lg:grid-cols-[1.4fr_1fr]"
        >
          <div className="relative aspect-[16/8] overflow-hidden rounded-2xl">
            <Image
              src="https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=1400&q=80"
              alt="Why invest now"
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink-900/60 via-ink-900/10 to-transparent" />
            <div className="absolute inset-y-0 left-0 flex flex-col justify-center p-8 text-white sm:p-12">
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/70">
                Timing
              </span>
              <h3 className="mt-2 font-serif text-3xl leading-tight sm:text-4xl">
                Why Invest Now?
              </h3>
              <p className="mt-3 max-w-md text-sm text-white/80">
                The North Indian premium leisure market is entering a
                decade-long upcycle. Supply is constrained, demand from urban
                buyers is compounding, and infrastructure is finally catching up.
              </p>
            </div>
          </div>

          <Link
            href="/strategy"
            className="group relative flex items-end justify-between overflow-hidden rounded-2xl bg-sage-100 p-8 transition-colors hover:bg-sage-200"
          >
            <div>
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-sage-700">
                Read more
              </span>
              <h3 className="mt-2 font-serif text-3xl leading-tight text-ink-900">
                See more
              </h3>
            </div>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-ink-800 transition-transform group-hover:rotate-12">
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </Link>
        </motion.div>
      </Container>
    </Section>
  );
}
