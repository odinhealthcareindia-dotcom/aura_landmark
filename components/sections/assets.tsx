'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Container, Section } from '@/components/ui/container';

export function Assets() {
  return (
    <Section className="pt-0">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid items-center gap-5 lg:grid-cols-[1fr_1.4fr]"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image
              src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80"
              alt="Aura Landmark acquired property"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>

          <div className="rounded-3xl bg-sage-50 p-10 sm:p-14">
            <h2 className="font-serif text-4xl uppercase leading-[1.05] tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
              Aura Acquired
              <br />
              <span className="text-sage-700">Institutional Assets</span>
            </h2>
            <p className="mt-5 max-w-md text-sm text-ink-600 sm:text-base">
              Our portfolio spans premium plotted developments, boutique resorts,
              and managed second homes — each acquired with title-clear due
              diligence, RERA compliance, and a clear path to value creation.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4">
              <Metric value="₹500Cr+" label="GAV under management" />
              <Metric value="15+" label="Assets acquired" />
              <Metric value="4" label="Districts active" />
            </div>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}

function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="border-l border-sage-200 pl-3">
      <div className="font-serif text-2xl text-ink-900 sm:text-3xl">{value}</div>
      <div className="mt-1 text-[11px] leading-snug text-ink-500 sm:text-xs">
        {label}
      </div>
    </div>
  );
}
