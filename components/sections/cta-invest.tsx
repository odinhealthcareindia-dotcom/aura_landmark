'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Container, Section } from '@/components/ui/container';

export function CtaInvest() {
  return (
    <Section className="pt-0">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="font-serif text-3xl leading-tight text-ink-900 sm:text-4xl lg:text-5xl">
            Act now to secure your{' '}
            <span className="italic text-gold-500">Investment</span> in the Fund
            — limited slots available
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm text-ink-500 sm:text-base">
            Our flagship offerings are open to a select cohort of accredited
            investors. Speak with our team to understand suitability, KYC
            requirements under SEBI and FEMA, and the on-ground due diligence
            we&apos;ve already completed.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/contact" variant="outline" size="lg">
              Schedule
            </Button>
            <Button href="/contact" variant="primary" size="lg" showArrow>
              Contact us
            </Button>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
