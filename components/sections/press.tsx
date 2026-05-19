'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/ui/container';

const OUTLETS = [
  'The Economic Times',
  'Mint',
  'Business Standard',
  'Hindustan Times',
  'Financial Express',
  'Moneycontrol'
];

export function Press() {
  return (
    <section className="border-y border-ink-100 bg-white/50 py-12">
      <Container>
        <div className="flex flex-col items-center gap-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-ink-400">
            As featured in
          </p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid w-full grid-cols-2 items-center justify-items-center gap-x-6 gap-y-6 sm:grid-cols-3 lg:grid-cols-6"
          >
            {OUTLETS.map((name) => (
              <div
                key={name}
                className="font-serif text-base text-ink-400 transition-colors hover:text-ink-700 sm:text-lg"
              >
                {name}
              </div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
