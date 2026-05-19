'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Container, Section, EyebrowLabel } from '@/components/ui/container';

export function WhoWeAre() {
  return (
    <Section>
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80"
                alt="Aura Landmark team in strategy session"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative mt-10 aspect-[3/4] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"
                alt="Architectural review at Aura Landmark"
                fill
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <EyebrowLabel>About Aura Landmark</EyebrowLabel>
            <h2 className="mt-3 font-serif text-4xl leading-tight text-ink-900 sm:text-5xl">
              Who we are
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-500 sm:text-lg">
              Aura Landmark is a private real estate investment firm head­quartered
              in Kasauli, Himachal Pradesh. We acquire and develop
              institutional-grade hill-station assets while focusing on long-term
              capital growth and tangible, asset-backed value.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-500">
              From plotted developments to managed boutique residences, we
              partner with families, NRIs, and institutions who believe in
              India&apos;s next chapter of premium hospitality and second-home
              demand — and who want to own a piece of it.
            </p>
            <div className="mt-8">
              <Button href="/about" variant="primary" showArrow>
                See more
              </Button>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
