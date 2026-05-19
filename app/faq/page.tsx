import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui/page-header';
import { Container, Section } from '@/components/ui/container';
import { FaqAccordion } from '@/components/sections/faq-accordion';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description:
    'Common questions about Aura Landmark — minimum investment, RERA compliance, NRI investing, taxation, and the on-ground due diligence we perform on every asset.',
  alternates: { canonical: '/faq' }
};

const FAQS = [
  {
    q: 'What is the minimum investment for an Aura Landmark offering?',
    a: 'Most of our current offerings have a minimum ticket size of ₹25 lakh. Specific projects (particularly plotted developments) may begin at lower entry points, while fund products typically start at ₹50 lakh. Please request the relevant offer document for exact figures.'
  },
  {
    q: 'Is Aura Landmark RERA-registered?',
    a: 'Yes. Every project we develop is registered with the Himachal Pradesh Real Estate Regulatory Authority (HPRERA) before any sale or marketing activity, in compliance with the Real Estate (Regulation and Development) Act, 2016.'
  },
  {
    q: 'Can NRIs invest in Aura Landmark offerings?',
    a: 'Yes. NRIs and OCIs can invest under the FEMA (Foreign Exchange Management Act) rules using NRE or NRO accounts. We support the documentation, including PAN, FATCA, and KYC, and we work with experienced advisors to ensure smooth onboarding and repatriation.'
  },
  {
    q: 'What kind of returns can I expect?',
    a: 'Target returns vary by project type. Plotted developments typically target 17–19% IRR over 3 years, boutique residences target 20–22% IRR over 4–5 years, and managed second homes target 18–20% IRR over 5 years. These are projections, not guarantees.'
  },
  {
    q: 'How do you select and vet new assets?',
    a: 'Every asset goes through a four-stage process — location screening, independent title and approvals diligence, financial modelling, and partner co-investment commitment — before being offered to investors.'
  },
  {
    q: 'How is my investment documented and held?',
    a: 'Depending on the structure, investors hold either a registered property title, a beneficial interest via a SEBI-registered AIF, or a structured allotment letter. All documents are uploaded to your investor portal for ongoing access.'
  },
  {
    q: 'What are the tax implications?',
    a: 'Real estate investments are subject to capital gains tax, applicable TDS, and where relevant, GST during construction. We share standardised tax briefings with each offer document, though we strongly recommend independent tax advice.'
  },
  {
    q: 'How can I visit a project site?',
    a: 'Site visits can be arranged on weekdays and weekends. Please request a slot through our contact form or by emailing the investor relations team — we typically host visits in groups, with hospitality arranged at our partner properties in Kasauli.'
  }
];

export default function FaqPage() {
  return (
    <>
      <PageHeader
        eyebrow="FAQ"
        title="Frequently asked questions"
        description="Quick answers on minimums, compliance, taxation, NRI investing, and the way we operate."
      />

      <Section>
        <Container className="max-w-3xl">
          <FaqAccordion items={FAQS} />
        </Container>
      </Section>
    </>
  );
}
