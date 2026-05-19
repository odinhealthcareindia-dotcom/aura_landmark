'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-10">
      <div className="absolute inset-x-0 top-0 -z-10 h-[680px]">
        <div className="absolute inset-0 bg-gradient-to-b from-ink-50/60 via-background to-background" />
        <div className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      </div>

      <Container className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative z-10"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white/70 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-ink-600 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-sage-500" />
              Kasauli · Himachal Pradesh · India
            </div>
            <h1 className="text-balance font-serif text-4xl leading-[1.05] text-ink-900 sm:text-5xl lg:text-6xl xl:text-7xl">
              Your Path to{' '}
              <span className="italic text-gold-500">Real Estate</span>{' '}
              <span className="block">Prosperity Starts Here.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-500 sm:text-lg">
              Aura Landmark is a private real estate investment firm acquiring
              institutional-grade hill-station assets across the Himalayan
              foothills — focused on long-term growth, capital preservation, and
              tangible value for the discerning Indian investor.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="/contact" variant="dark" size="lg" showArrow>
                Book a Strategy Call
              </Button>
              <Button href="/offerings" variant="outline" size="lg">
                View Current Offerings
              </Button>
            </div>

            <div className="mt-12 grid max-w-lg grid-cols-3 gap-6">
              <Stat value="₹500 Cr+" label="Asset value targeted" />
              <Stat value="12+" label="Projects in pipeline" />
              <Stat value="100%" label="Title-clear land" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl shadow-ink-900/10 ring-1 ring-ink-900/5">
              <Image
                src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80"
                alt="Modern hill-station residence — Aura Landmark"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-900/80 via-ink-900/30 to-transparent p-6 text-white">
                <div className="text-xs font-medium uppercase tracking-widest text-white/70">
                  Featured Acquisition
                </div>
                <div className="mt-1 font-serif text-2xl">Aura Pine Crest, Kasauli</div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 hidden w-56 rounded-2xl border border-ink-100 bg-white p-4 shadow-xl sm:block">
              <div className="text-[11px] font-medium uppercase tracking-wider text-ink-400">
                Average IRR target
              </div>
              <div className="mt-1 font-serif text-3xl text-ink-900">18–22%</div>
              <div className="mt-1 text-xs text-ink-500">
                Across the current Aura Landmark portfolio
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-serif text-2xl text-ink-900 sm:text-3xl">{value}</div>
      <div className="mt-1 text-xs leading-snug text-ink-500">{label}</div>
    </div>
  );
}
