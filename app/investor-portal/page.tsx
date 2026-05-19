import type { Metadata } from 'next';
import { Lock, FileText, BarChart3, ShieldCheck } from 'lucide-react';
import { PageHeader } from '@/components/ui/page-header';
import { Container, Section } from '@/components/ui/container';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Investor Portal',
  description:
    'Access your Aura Landmark investor dashboard — portfolio statements, quarterly NAVs, KYC documents, and project updates in one secure location.',
  alternates: { canonical: '/investor-portal' }
};

const FEATURES = [
  {
    icon: BarChart3,
    title: 'Portfolio dashboard',
    body: 'Real-time view of your committed capital, drawn capital, distributions, and NAV across every Aura Landmark investment.'
  },
  {
    icon: FileText,
    title: 'Documents & statements',
    body: 'Signed agreements, KYC records, capital call notices, distribution statements, and tax documents.'
  },
  {
    icon: ShieldCheck,
    title: 'Bank-grade security',
    body: 'Two-factor authentication, end-to-end TLS, and SOC 2-aligned controls protect your account and documents.'
  }
];

export default function InvestorPortalPage() {
  return (
    <>
      <PageHeader
        eyebrow="Investor Portal"
        title="Your investments. Your data. One secure home."
        description="Existing Aura Landmark investors can sign in to review portfolio performance, statements, and KYC records."
      />

      <Section>
        <Container>
          <div className="mx-auto max-w-md">
            <div className="rounded-3xl border border-ink-100 bg-white p-8 shadow-sm sm:p-10">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink-900 text-white">
                  <Lock className="h-4 w-4" />
                </span>
                <h2 className="font-serif text-xl text-ink-900">
                  Sign in to your account
                </h2>
              </div>
              <form className="mt-6 space-y-4">
                <label className="block">
                  <span className="text-xs font-medium uppercase tracking-wider text-ink-500">
                    Email address
                  </span>
                  <input
                    type="email"
                    required
                    className="mt-2 block w-full rounded-lg border border-ink-200 bg-white px-4 py-3 text-sm outline-none focus:border-sage-500 focus:ring-2 focus:ring-sage-100"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-medium uppercase tracking-wider text-ink-500">
                    Password
                  </span>
                  <input
                    type="password"
                    required
                    className="mt-2 block w-full rounded-lg border border-ink-200 bg-white px-4 py-3 text-sm outline-none focus:border-sage-500 focus:ring-2 focus:ring-sage-100"
                  />
                </label>
                <Button type="submit" variant="dark" size="lg" className="w-full justify-center">
                  Sign in
                </Button>
                <div className="flex items-center justify-between text-xs text-ink-500">
                  <a href="#" className="hover:text-ink-900">
                    Forgot password?
                  </a>
                  <a href="/contact" className="hover:text-ink-900">
                    Need access? Contact us
                  </a>
                </div>
              </form>
            </div>
            <p className="mt-6 text-center text-xs text-ink-400">
              Not yet an Aura Landmark investor?{' '}
              <a href="/contact" className="text-ink-700 underline">
                Request investor accreditation
              </a>
              .
            </p>
          </div>
        </Container>
      </Section>

      <Section className="bg-ink-50/60 pt-0">
        <Container>
          <div className="grid gap-6 md:grid-cols-3">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-ink-100 bg-white p-7"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sage-50 text-sage-600">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-serif text-lg text-ink-900">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
