'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Container, Section } from '@/components/ui/container';

const QUESTIONS = [
  'What is the Aura Landmark Strategic Income Fund?',
  'What is our Investment Strategy?',
  'Why invest in a fund now?'
];

export function CurrentOffering() {
  return (
    <Section className="pt-0">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl"
        >
          <Image
            src="https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1600&q=80"
            alt="Aura Landmark Strategic Income Fund"
            width={1600}
            height={900}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-ink-900/85 via-ink-900/50 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-between p-8 text-white sm:p-12 lg:p-16">
            <h2 className="font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
              Current Offering
            </h2>
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <ul className="space-y-2 text-sm text-white/85 sm:text-base">
                {QUESTIONS.map((q) => (
                  <li key={q} className="flex items-start gap-2">
                    <span className="mt-1.5 inline-block h-1 w-1 rounded-full bg-gold-400" />
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/offerings"
                className="group inline-flex items-center gap-3 rounded-full bg-white/10 px-2 py-2 pl-5 text-sm font-medium text-white backdrop-blur transition-colors hover:bg-white/20"
              >
                See more
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink-900 transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
