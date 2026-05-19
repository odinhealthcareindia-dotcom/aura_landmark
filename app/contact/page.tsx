import type { Metadata } from 'next';
import { Mail, Phone, MapPin } from 'lucide-react';
import { PageHeader } from '@/components/ui/page-header';
import { Container, Section } from '@/components/ui/container';
import { ContactForm } from '@/components/sections/contact-form';
import { siteConfig } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with Aura Landmark — schedule a strategy call, request an offer document, or visit our registered office in Kasauli, Himachal Pradesh.',
  alternates: { canonical: '/contact' }
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get in Touch"
        title="Let's talk about your investment goals"
        description="Whether you're exploring a single offering or a portfolio allocation, our team will respond personally within one business day."
      />

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <h2 className="font-serif text-2xl text-ink-900">
                Reach us directly
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-500">
                Our team is based in Kasauli and reachable through phone, email,
                or a scheduled site visit.
              </p>

              <ul className="mt-8 space-y-6">
                <ContactRow
                  icon={<MapPin className="h-5 w-5" />}
                  title="Registered Office"
                  body={`${siteConfig.address.floor}, ${siteConfig.address.plot}\n${siteConfig.address.building}, ${siteConfig.address.street}\n${siteConfig.address.city}, ${siteConfig.address.district}\n${siteConfig.address.state} ${siteConfig.address.pin}, ${siteConfig.address.country}`}
                />
                <ContactRow
                  icon={<Mail className="h-5 w-5" />}
                  title="Email"
                  body={siteConfig.email}
                  href={`mailto:${siteConfig.email}`}
                />
                <ContactRow
                  icon={<Phone className="h-5 w-5" />}
                  title="Phone"
                  body={siteConfig.phone}
                  href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
                />
              </ul>

              <div className="mt-10 overflow-hidden rounded-2xl border border-ink-100">
                <iframe
                  title="Aura Landmark office location"
                  src="https://www.google.com/maps?q=Kasauli,+Himachal+Pradesh,+173209&output=embed"
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div>
              <h2 className="font-serif text-2xl text-ink-900">
                Send us a message
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-500">
                Share a few details and our investor relations team will reach
                out within one business day.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}

function ContactRow({
  icon,
  title,
  body,
  href
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
  href?: string;
}) {
  const text = (
    <div>
      <div className="text-[11px] font-medium uppercase tracking-wider text-ink-400">
        {title}
      </div>
      <div className="mt-1 whitespace-pre-line text-sm text-ink-700">
        {body}
      </div>
    </div>
  );
  return (
    <li className="flex items-start gap-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage-50 text-sage-600">
        {icon}
      </span>
      {href ? (
        <a href={href} className="hover:text-ink-900">
          {text}
        </a>
      ) : (
        text
      )}
    </li>
  );
}
